package databag

import (
	"bytes"
	"errors"
	"net/http"
	"time"
)

func imageContentType(data []byte) (string, error) {
	contentType := http.DetectContentType(data)
	switch contentType {
	case "image/jpeg", "image/png", "image/gif", "image/webp":
		return contentType, nil
	default:
		return "", errors.New("unsupported image type")
	}
}

func serveImage(w http.ResponseWriter, r *http.Request, data []byte, modified time.Time) {
	contentType, err := imageContentType(data)
	if err != nil {
		ErrResponse(w, http.StatusNotFound, err)
		return
	}
	w.Header().Set("Content-Type", contentType)
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.Header().Set("Content-Security-Policy", "sandbox")
	http.ServeContent(w, r, "image", modified, bytes.NewReader(data))
}

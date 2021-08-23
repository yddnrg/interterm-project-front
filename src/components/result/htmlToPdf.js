// 导出页面为PDF格式
import html2Canvas from "html2canvas";
import JsPDF from "jspdf";
export default {
  install(Vue, options) {
    Vue.prototype.getPdf = function(title) {
      html2Canvas(document.querySelector("#pdfDom"), {
        allowTaint: true,
      }).then(function(canvas) {
        let contentWidth = canvas.width;
        let contentHeight = canvas.height;
        let pageHeight = contentHeight;
        let leftHeight = contentHeight;
        // console.log(contentWidth,contentHeight,pageHeight,leftHeight)
        let position = 0;
        let imgWidth = contentWidth;
        let imgHeight = contentHeight;
        let pageData = canvas.toDataURL("image/jpeg", 1.0);
        let PDF = new JsPDF("", "pt", [imgWidth, imgHeight]);
        PDF.addImage(pageData, "JPEG", 0, 0, imgWidth, imgHeight);
        PDF.save(title + ".pdf");
      });
    };
  },
};

// 导出页面为PDF格式
import html2Canvas from "html2canvas";
import JsPDF from "jspdf";
export default {
  install(Vue, options) {
    Vue.prototype.getPdf = function(title) {
      html2Canvas(document.querySelector("#pdfDom"), {
        allowTaint: true,
        scale: 1, // 提升画面质量，但是会增加文件大小
        useCORS: true, // 允许跨域图片 当图片是链接地址时，需加该属性，否组无法显示图片
        dpi: window.devicePixelRatio * scale, // 将分辨率提高到特定的DPI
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
        // if (leftHeight < pageHeight) {
        PDF.addImage(pageData, "JPEG", 0, 0, imgWidth, imgHeight);
        // } else {
        //   while (leftHeight > 0) {
        //     PDF.addImage(pageData, 'JPEG', 0, position, imgWidth, imgHeight)
        //     leftHeight -= pageHeight
        //     position -= 841.89
        //     if (leftHeight > 0) {
        //       PDF.addPage()
        //     }
        //   }
        // }
        PDF.save(title + ".pdf");
      });
    };
  },
};

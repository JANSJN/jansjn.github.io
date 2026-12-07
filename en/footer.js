(function () {
  // 根据当前页面在目录中的深度自动计算前缀（例如根目录为 ""，子目录 pages/ 下为 "../"）
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  // 去掉最后的文件名（如 main_2.html）
  if (pathParts.length > 0 && pathParts[pathParts.length - 1].includes('.')) {
    pathParts.pop();
  }
  // 如果你的网页都在同一级子目录（如 /pages/），也可直接写死：const prefix = '../';
  const prefix = pathParts.length > 0 ? '../'.repeat(pathParts.length) : '';

  const footerHTML = `
    <footer class="portal-footer" role="contentinfo">
      <div class="footer-inner">
        <div class="footer-grid">
          <div>
            <h4 class="footer-brand-title">American Conquest Greater China Gaming Platform</h4>
            <h4 class="footer-brand-title">征服美洲大中华区游戏平台</h4>
                      </div>
          <div>
            <h4 class="footer-col-title">Player Community</h4>
            <ul class="footer-links">
              <li>
                <a href="https://qun.qq.com/universal-share/share?ac=1&authKey=0fMVUUq7bTECKMxXZHxZ8IwszANZdUzJ8G8IZCJDYDldZ2eu%2BKzvaaDGqy6JTM7K&busi_data=eyJncm91cENvZGUiOiI2MDI0MDgwNzQiLCJ0b2tlbiI6IkxwN1djQWVkcTludmRObkY2M28xTlVaNTVXYkZOUWdOMTRHT2N6cmJkZG1HRE1ZSmRJUXk5cXpzaDVYUkdvK2MiLCJ1aW4iOiIxMzYxMDk1OTcwIn0%3D&data=1WniAcfLcynfAfp7to_v8-JZBCz-Riqj8uAeCMGEgcuS1H2VTVtFeMtdT8aNyopl0NmxpcxXipR5J7RpChao6w&svctype=4&tempid=h5_group_info" target="_blank" rel="noopener noreferrer">
                  <span>Join Tencent QQ Group</span>
                </a>
              </li>
              <li>
                <a href="https://discord.gg/ts6XC9EN9T" target="_blank" rel="noopener noreferrer">
                  <span>Join Discord</span>
                </a>
              </li>
              <li>
                <a href="https://space.bilibili.com/102269257" target="_blank" rel="noopener noreferrer">
                  <span>征服美洲 on Bilibili</span>
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@gexozoid" target="_blank" rel="noopener noreferrer">
                  <span>Gexozoid on YouTube</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="footer-col-title">External Outposts</h4>
            <ul class="footer-links">
              <li>
                <a href="https://www.gsc-game.com/" target="_blank" rel="noopener noreferrer">
                  <span>GSC Game World Official</span>
                </a>
              </li>
              <li>
                <a href="https://www.ac-server.net/" target="_blank" rel="noopener noreferrer">
                  <span>AC·SERVER</span>
                </a>
              </li>
              <li>
                <a href="https://www.moddb.com/engines/gsc-rts" target="_blank" rel="noopener noreferrer">
                  <span>GSC RTS | Mod DB</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
                   <a href="#" class="footer-back-top" onclick="window.scrollTo({top: 0, behavior: 'smooth'}); return false;">
            &#9650; Return to Top
          </a>
        </div>
      </div>
    </footer>
`;

  const target = document.getElementById('site-footer') || document.querySelector('.portal-wrapper') || document.body;
  if (document.getElementById('site-footer')) {
    document.getElementById('site-footer').outerHTML = footerHTML;
  } else {
    target.insertAdjacentHTML('beforeend', footerHTML);
  }
})();
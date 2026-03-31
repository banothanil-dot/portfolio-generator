document.getElementById('generate-btn').addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const profession = document.getElementById('profession').value;
    const photoInput = document.getElementById('photo').files[0];
    const about = document.getElementById('about').value;
    const education = document.getElementById('education').value;
    const skills = document.getElementById('skills').value.split(',').map(skill => skill.trim());
    const experience = document.getElementById('experience').value;
    const projects = document.getElementById('projects').value.split('\n').map(project => `<li>${project}</li>`).join('');
    const certificates = document.getElementById('certificates').value.split('\n').map(certificate => `<li>${certificate}</li>`).join('');
    const achievements = document.getElementById('achievements').value;
    const template = document.getElementById('template').value;
  
    const reader = new FileReader();
    reader.onload = function () {
      const photoDataURL = reader.result;
  
      // Fetch the chosen template
      fetch(`templates/${template}.html`)
        .then(response => response.text())
        .then(templateContent => {
          // Replace placeholders with user input
          const populatedTemplate = templateContent
            .replace('{{name}}', name)
            .replace('{{profession}}', profession)
            .replace('{{photo}}', photoDataURL ? `<img src="${photoDataURL}" alt="Photo" style="max-width: 150px; border-radius: 50%;">` : '')
            .replace('{{about}}', about)
            .replace('{{education}}', education)
            .replace('{{skills}}', skills.map(skill => `<li>${skill}</li>`).join(''))
            .replace('{{experience}}', experience)
            .replace('{{projects}}', projects)
            .replace('{{certificates}}', certificates)
            .replace('{{achievements}}', achievements);
  
          // Update the preview
          const previewFrame = document.getElementById('preview');
          previewFrame.contentWindow.document.open();
          previewFrame.contentWindow.document.write(populatedTemplate);
          previewFrame.contentWindow.document.close();
        });
    };
  
    if (photoInput) {
      reader.readAsDataURL(photoInput);
    } else {
      reader.onload();
    }
  });
  
  document.getElementById('download-btn').addEventListener('click', () => {
    const previewFrame = document.getElementById('preview');
    const content = previewFrame.contentWindow.document.documentElement.innerHTML;
  
    const blob = new Blob([content], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'portfolio.html';
    link.click();
  });
  
  
---
title: 콤팩트성과 고윳값
summary: 유계 열린집합에서 경계가 0 인 원소의 공간이 𝐋² 에 콤팩트하게 들어간다는 것을 증명하고, 그로부터 디리클레 고윳값의 목록을 만들어 영역이 바뀔 때의 변화와 고유함수의 모양을 살핀다.
concepts: [rellich-theorem, eigenvalues-of-a-compactly-embedded-form, dirichlet-eigenvalues-of-a-bounded-open-set, min-max-and-domain-monotonicity, smoothness-of-eigenfunctions, first-dirichlet-eigenfunction, small-holes-and-the-first-eigenvalue]
---

정사각형과 원판에서는 라플라시안의 고유함수를 식으로 적을 수 있었습니다. 다른 모양의 영역에서도 고윳값이 있을까요? 식을 찾는 대신 에너지의 비 $\lVert \mathsf{D}v \rVert^2/\lVert v \rVert^2$이 가장 작은 원소를 찾으려면, 비가 점점 작아지는 원소들이 어딘가로 모여야 합니다. 무한차원 공간에서는 유계라는 것만으로 그런 일이 생기지 않습니다.

[[rellich-theorem|렐리히 정리]]가 모자란 것을 채웁니다. 유계 열린집합에서 $\mathbf{H}^1_0(\Omega)$의 유계인 부분집합은 $\mathbf{L}^2(\Omega)$의 노름으로 보면 유한 개의 작은 공으로 덮입니다. 영역을 정육면체로 나누어 조각마다 평균으로 바꾸면 되고, 경계의 모양에 관한 가정은 없습니다. [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]은 추상적인 정리입니다. 에너지가 정하는 공간이 더 큰 힐베르트 공간에 콤팩트하게 들어가면, 콤팩트 대칭 작용소의 스펙트럼 정리를 써서 고윳값을 차례로 늘어놓을 수 있습니다.

둘을 합치면 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]이 나옵니다. 공집합이 아닌 모든 유계 열린집합에 고윳값의 목록이 있고, 정사각형과 원판에서는 편미분방정식 입문에서 찾은 것이 전부입니다. [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]은 고유벡터를 모르는 채로 고윳값을 견주는 방법입니다. 영역을 넓히면 고윳값은 커지지 않습니다.

여기까지의 고유벡터는 $\mathbf{L}^2(\Omega)$의 원소일 뿐입니다. [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]은 변수를 하나 늘려 조화함수로 바꾸는 방법으로, 그것이 매끄러운 함수가 주는 원소라는 것을 보입니다. 이제 점에서의 값을 말할 수 있으므로 [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]를 물을 수 있습니다. 연결인 영역에서 첫째 고유함수는 어디에서도 $0$이 아니고, 다른 고윳값의 고유함수는 모두 부호가 바뀝니다.

마지막 항목 [[small-holes-and-the-first-eigenvalue|작은 구멍과 첫째 고윳값]]은 배운 것을 모아 씁니다. 평면의 영역에서 반지름이 $\varepsilon$인 원판을 빼고 구멍의 가장자리도 고정하면 첫째 고윳값은 작아지지 않고, $\varepsilon$이 충분히 작으면 늘어나는 양은 $1/\ln(1/\varepsilon)$의 상수배를 넘지 않습니다. 셋째 단원에서 한 점을 지울 때 쓴 로그 모양의 함수가 여기서 다시 나옵니다.

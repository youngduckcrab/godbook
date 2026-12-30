---
title: 가브리엘 정리
summary: 딘킨 퀴버의 직기약 표현이 양근과 하나씩 짝을 이룬다는 것을 증명하고, 세 부분공간과 네 부분공간의 배치로 그 뜻을 읽는다. 유클리드 퀴버에서 끝없는 열을 만들어 직기약 표현이 유한 개인 퀴버를 모두 찾는다.
concepts:
  - indecomposables-over-dynkin-quivers-reach-simples
  - gabriel-theorem-for-dynkin-quivers
  - endomorphisms-of-indecomposables-over-dynkin-quivers
  - three-subspaces-of-a-vector-space
  - four-subspaces-of-a-vector-space
  - euclidean-quivers-have-infinitely-many-indecomposables
  - quivers-of-finite-representation-type
---

앞의 두 단원에서 산술과 표현의 도구를 따로 마련했습니다. 산술 쪽에는 [[coxeter-transformation-of-a-dynkin-quiver|콕세터 변환]]이 있고, 양의 벡터는 언젠가 양의 세계를 벗어난다고 말해 줍니다. 표현 쪽에는 [[reflection-functors-and-indecomposables|반사 함자]]가 있고, 벗어나는 순간의 표현이 단순표현이라고 말해 줍니다. 이 단원은 둘을 합치는 것으로 시작합니다. [[indecomposables-over-dynkin-quivers-reach-simples|딘킨 퀴버의 직기약 표현은 모두 단순표현으로 내려가고]], 내려간 길은 차원벡터만으로 정해집니다.

길을 거꾸로 되짚으면 [[gabriel-theorem-for-dynkin-quivers|가브리엘 정리]]입니다. 직기약 표현의 차원벡터는 양근이고, 양근마다 표현이 꼭 하나씩 있습니다. 행렬의 묶음을 분류하는 문제가 이차방정식의 정수해를 세는 문제로 바뀐 것입니다. [[endomorphisms-of-indecomposables-over-dynkin-quivers|자기준동형과 Ext¹]]을 다루는 항목에서는 이 표현들이 상수배 말고는 자기준동형을 갖지 않는다는 것을 확인하고, 차원벡터가 정해진 표현의 가짓수를 양근의 합으로 쓰는 방법의 수로 셉니다.

다음 두 항목은 정리를 눈에 보이는 문제에 씁니다. [[three-subspaces-of-a-vector-space|세 부분공간의 배치]]는 아홉 가지 조각으로 나뉘고, 새로운 조각은 평면의 세 직선 하나뿐입니다. 이 조각이 있는지는 분배법칙이 성립하는지로 알 수 있습니다. [[four-subspaces-of-a-vector-space|부분공간을 하나 더 놓으면]] 사정이 완전히 달라집니다. 선형사상을 분류하는 문제가 통째로 들어와 조각이 끝없이 많아집니다.

셋과 넷 사이의 경계는 우연이 아닙니다. [[euclidean-quivers-have-infinitely-many-indecomposables|유클리드 퀴버]]에는 콕세터 함자를 아무리 되풀이해도 사라지지 않는 표현의 열이 있습니다. 딘킨 퀴버가 아닌 연결 퀴버는 유클리드 그래프를 품거나 겹친 화살표나 고리를 가지므로, [[quivers-of-finite-representation-type|직기약 표현이 유한 개인 퀴버]]는 모든 연결 성분이 딘킨 퀴버인 것뿐입니다. 이 판정에는 화살표의 방향도 체도 나오지 않습니다.

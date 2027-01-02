---
title: 그린 함수와 영상법
summary: 유계 영역의 그린 함수를 정하고 그것으로 푸아송 방정식의 해를 적는다. 공과 반공간에서 그린 함수와 푸아송 핵을 구하고, 반사한 점에 전하를 놓는 영상법과 평면의 영역을 등각사상으로 옮기는 방법을 쓸 수 있는 때와 실패하는 때까지 다룬다.
concepts:
  - green-function-of-a-bounded-domain
  - representation-by-green-functions
  - green-function-of-a-ball
  - poisson-kernel-of-a-ball
  - green-function-of-the-half-space
  - method-of-images
  - images-in-a-slab
  - conformal-mapping-method
---

기본해와의 합성곱은 전체 공간에서 $\operatorname{lap} u = f$를 풀지만, 경계가 있는 영역의 경계값은 맞추지 못합니다. 이 단원은 기본해에 조화함수를 더해 경계에서 $0$이 되게 고칩니다. 그것이 [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]이고, 극을 움직여 얻은 함수 하나가 모든 오른쪽 변에 대한 답을 담습니다. [[representation-by-green-functions|그린 함수로 해를 적기]]는 해를 적분으로 적고, 경계가 매끄러우면 경계값까지 그 법선도함수로 적습니다.

그린 함수가 있다는 것과 식으로 아는 것은 다릅니다. [[green-function-of-a-ball|공의 그린 함수]]는 구면에 대한 반사점에 전하 하나를 놓아 얻습니다. 그 법선도함수가 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]입니다. 핵으로 공의 디리클레 문제를 풀고 나면, 평균값 성질을 가진 연속함수가 조화라는 것과 조화함수의 고른 극한이 조화라는 것이 따라옵니다. 이 두 사실은 뒤의 증명에서 도구로 되풀이해 쓰입니다.

[[green-function-of-the-half-space|반공간의 그린 함수와 푸아송 핵]]에서는 영역이 유계가 아니라서 해가 하나로 정해지려면 무한대에서의 조건이 있어야 합니다. 반사한 함수를 만들어 리우빌의 정리를 쓰는 논법이 여기서 처음 나오고, 이어지는 두 항목에서 그대로 쓰입니다. [[method-of-images|영상법]]은 벽이 여러 개일 때 반사를 되풀이하는 절차입니다. 반사한 점이 영역 안에 떨어지는지가 쓸 수 있는지를 가릅니다. [[images-in-a-slab|판 사이의 영상]]에서는 점이 무한히 많아 더하는 순서까지 살펴야 합니다.

평면에서는 길이 하나 더 있습니다. [[conformal-mapping-method|등각사상으로 푸는 방법]]은 영역을 원판이나 상반평면으로 펴서 풉니다. 영상법이 막히는 쐐기도 이 방법으로는 풀립니다. 대신 삼차원 이상에서는 쓸 수 없고 사상의 식을 알아야 합니다.

부호는 이 단원 내내 $\operatorname{lap} u = f$에 맞춥니다. 그래서 그린 함수는 $0$ 이하입니다. 변분법과 수치 방법을 다루는 7단원과 8단원은 $-\operatorname{lap} u = f$로 쓰므로, 거기에 이 단원의 식을 쓸 때는 그린 함수의 부호를 바꿉니다.

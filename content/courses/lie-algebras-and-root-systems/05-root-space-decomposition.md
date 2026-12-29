---
title: 근 공간 분해
summary: 복소 반단순 리 대수에서 극대 토랄 부분대수를 잡아 전체를 동시 고유공간으로 나누고, 거기에 나오는 범함수를 근이라 부른다. 근마다 sl₂(ℂ)와 동형인 부분 리 대수를 찾아, 근 공간이 1차원이라는 것과 근이 끊어지지 않는 열을 이룬다는 것을 증명한다.
concepts:
  - toral-subalgebra
  - centralizer-of-a-maximal-toral-subalgebra
  - root-space-decomposition
  - sl2-triple-of-a-root
  - root-spaces-are-one-dimensional
  - root-strings-in-a-semisimple-lie-algebra
---

$\mathfrak{sl}_2(\mathbb{C})$를 다룰 때 우리는 원소 $H$를 축으로 삼았습니다. $X$는 $\operatorname{ad}(H)$의 고윳값을 $2$만큼 올리고 $Y$는 $2$만큼 내립니다. 이 단원에서는 아무 반단순 복소 리 대수에서나 이런 축을 세웁니다. 축은 원소 하나가 아니라, 서로 교환하고 대각화 가능하게 작용하는 원소들로 된 부분 리 대수입니다.

그것이 [[toral-subalgebra|극대 토랄 부분대수]]입니다. 정의에는 원소마다의 조건만 있고 가환이라는 말은 없는데, 가환은 저절로 나옵니다. 앞에서 교환하는 대각화 가능 사상을 함께 대각화하는 법을 배운 것이 여기서 쓰입니다. 리 대수 전체가 동시 고유공간으로 나뉘고, 칸마다 범함수가 하나씩 붙습니다.

범함수 $0$의 칸에는 무엇이 있을까요? [[centralizer-of-a-maximal-toral-subalgebra|극대 토랄 부분대수의 중심화]]는 그 칸이 극대 토랄 부분대수 자신이라고 답합니다. 이 단원에서 증명이 가장 긴 곳입니다. 킬링 형식의 비퇴화, 추상 조르당 분해, 엥겔 정리가 모두 나오므로, 처음 읽을 때는 진술을 받아들이고 넘어갔다가 돌아와도 좋습니다.

나머지 칸에 붙은 범함수가 근입니다. [[root-space-decomposition|근 공간 분해]]는 괄호가 근을 더하고, 킬링 형식이 근 $\alpha$의 칸과 $-\alpha$의 칸을 짝짓는다고 말합니다. 킬링 형식은 범함수를 극대 토랄 부분대수의 원소로 바꾸는 사전도 되어 줍니다. 이 사전에서 쓰는 기호 $t_\lambda$와 $(\lambda, \mu)$를 익혀 두세요.

이제 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]을 찾습니다. 근 $\alpha$의 칸과 $-\alpha$의 칸에서 원소를 하나씩 골라 $\mathfrak{sl}_2(\mathbb{C})$와 똑같이 움직이는 세 원소를 얻습니다. 그러면 큰 리 대수 전체가 $\mathfrak{sl}_2(\mathbb{C})$의 표현이 되고, 알고 있는 표현론이 곧바로 결과를 냅니다. 고윳값 $\beta(h_\alpha)$가 모두 정수라는 것이 그 첫째입니다.

마지막 두 항목이 이 방법의 열매입니다. 대각합을 한 번 계산하면 [[root-spaces-are-one-dimensional|근 공간이 1차원]]이고 근의 배수 가운데 근인 것이 부호를 바꾼 것뿐임을 압니다. [[root-strings-in-a-semisimple-lie-algebra|반단순 리 대수의 근열]]에서는 근 $\beta$에서 $\alpha$ 방향으로 걸으면 근이 끊어지지 않고 이어지고, 그 열이 반사로 뒤집힌다는 것을 봅니다. 두 근의 합이 근이면 괄호가 합의 칸을 가득 채운다는 것도 여기서 나옵니다. 리 대수의 괄호를 근의 덧셈으로 읽을 수 있게 되는 것입니다.

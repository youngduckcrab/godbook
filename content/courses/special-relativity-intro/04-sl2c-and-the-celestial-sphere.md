---
title: SL(2, ℂ)와 천구
summary: 민코프스키 공간의 벡터를 2 × 2 에르미트 행렬로 적으면 행렬식이 1 인 2 × 2 복소 행렬이 로런츠 변환을 준다. 이 군이 제한 로런츠 군을 두 겹으로 덮는다는 것을 보이고, 빛의 방향이 이루는 천구에서 로런츠 변환이 뫼비우스 변환이 된다는 것을 써서 움직이는 사람이 보는 밤하늘과 로런츠 변환의 분류를 얻는다.
concepts:
  - hermitian-matrices-and-minkowski-space
  - sl2c-to-lorentz-group
  - sl2c-onto-the-lorentz-group
  - sl2c-covers-the-lorentz-group
  - celestial-sphere
  - lorentz-transformations-of-the-celestial-sphere
  - classification-of-lorentz-transformations
---

이 단원에서는 공간의 차원이 $3$입니다. 성분이 넷인 벡터를 $2 \times 2$ 에르미트 행렬 하나로 적을 수 있다는 우연 같은 사실에서 이야기가 시작됩니다. [[hermitian-matrices-and-minkowski-space|이렇게 적으면]] 민코프스키 형식은 행렬식에 빼기 부호를 붙인 것이 되고, 미래로 가는 빛 한 줄기는 복소수 두 개의 열로 적힙니다.

행렬식을 바꾸지 않는 방법은 쉽게 찾을 수 있습니다. 행렬식이 $1$인 복소 행렬 $N$을 왼쪽에, 그 켤레전치를 오른쪽에 곱하는 것입니다. [[sl2c-to-lorentz-group|이 방법은 로런츠 변환을 주고]], $N$과 $-N$이 같은 변환을 줍니다. 회전을 단위 사원수로 나타내던 것이 그 안에 그대로 들어 있습니다. [[sl2c-onto-the-lorentz-group|부스트를 주는 행렬]]도 찾을 수 있는데, 회전에서 각이 반으로 줄었듯이 신속도가 반으로 줄어 나타납니다. 그래서 제한 로런츠 변환은 모두 $2 \times 2$ 행렬에서 나옵니다.

두 군의 관계를 위상으로 읽은 것이 [[sl2c-covers-the-lorentz-group|두 겹 피복]]입니다. 부스트 쪽은 벡터공간처럼 밋밋하므로 구멍에 관한 일은 모두 회전 쪽에서 일어납니다. 공간을 한 바퀴 돌리는 움직임은 부스트를 섞어도 풀리지 않고 두 바퀴는 풀립니다. 이 항목은 피복 공간과 기본군을 배운 다음에 읽는 것이 좋고, 건너뛰어도 뒤의 항목을 읽을 수 있습니다.

이제 하늘을 봅니다. 빛의 방향 전체는 구면을 이루고, 이것이 [[celestial-sphere|천구]]입니다. 빛 한 줄기를 나타내는 복소수 두 개의 비만 남기면 확장된 복소평면의 점이 되므로, 로런츠 변환은 천구에서 뫼비우스 변환이 됩니다. 빛이 가는 방향과 눈에 보이는 방향이 서로 반대라는 것에 주의하십시오. 어느 쪽을 쓰는지에 따라 식의 부호가 달라집니다.

뫼비우스 변환에 관해 아는 것을 옮기면 [[lorentz-transformations-of-the-celestial-sphere|로런츠 변환이 밤하늘에 하는 일]]이 나옵니다. 빠르게 움직이는 사람에게 별들은 나아가는 쪽으로 모여 보이고, 지나가는 공의 윤곽은 여전히 원으로 보입니다. 마지막으로 [[classification-of-lorentz-transformations|로런츠 변환의 분류]]는 하늘에서 제자리에 남는 점이 하나인지 둘인지에서 시작합니다. 둘이면 한 축의 부스트와 그 축 둘레의 회전으로 나누어 볼 수 있고, 하나이면 그럴 수 없습니다.

손으로 따라가 볼 행렬로는 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$과 $\begin{pmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$을 권합니다. 앞의 것은 하늘의 점 하나만 고정하고, 뒤의 것은 신속도가 $\ln 4$인 부스트입니다.

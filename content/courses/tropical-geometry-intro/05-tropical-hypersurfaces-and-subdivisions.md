---
title: 열대 초곡면과 정칙 분할
summary: 여러 변수의 열대 다항식과 열대 초곡면을 정의하고, 카프라노프 정리로 보통의 초곡면과 잇는다. 열대 다항식이 공간을 나누는 칸과 지수들의 볼록 껍질을 나누는 쌍대 분할이 서로 짝을 이룬다는 것을 증명하고 예를 계산한다.
concepts:
  - tropical-polynomial-in-several-variables
  - tropical-hypersurface
  - kapranov-theorem
  - cells-of-a-tropical-polynomial
  - dual-subdivision
  - tropical-hypersurface-examples
---

변수가 하나일 때 열대 다항식의 그래프는 꺾인 선이었고, 꺾이는 점이 근이었습니다. 변수가 둘이면 그래프는 판을 이어 붙인 지붕이 되고, 꺾이는 자리는 점이 아니라 선이 됩니다. 이 단원은 그 자리를 도형으로 다룹니다.

먼저 [[tropical-polynomial-in-several-variables|여러 변수의 열대 다항식]]을 정의합니다. 여기에서 꼭 익혀 둘 것은 한 점 가까이에서 함수가 어떤 꼴인가를 말하는 (3)입니다. 이 단원의 증명은 대부분 여기에서 출발합니다. [[tropical-hypersurface|열대 초곡면]]은 최솟값을 주는 항이 둘 이상인 점의 집합이고, 함수가 아핀이 아닌 점의 집합과 같습니다.

[[kapranov-theorem|카프라노프 정리]]는 이 정의가 왜 자연스러운지 말해 줍니다. 값매김이 있는 대수적으로 닫힌 체에서 다항식의 영점을 모아 값매김을 취하면, 좌표가 값군에 드는 한 열대 초곡면의 점이 빠짐없이 나옵니다. 증명은 변수를 하나로 줄여 앞 단원의 [[valuations-of-roots|근의 값매김]]을 쓰는 것이라 짧습니다. 값매김이 낯설면 정리의 뜻만 읽고 지나가도 뒤의 세 항목을 읽을 수 있습니다.

나머지는 볼록기하입니다. [[cells-of-a-tropical-polynomial|열대 다항식이 나누는 칸]]은 같은 항들이 최솟값을 주는 점을 모아 공간을 다면체로 나눕니다. [[dual-subdivision|쌍대 분할]]은 그 항들의 지수를 모아 볼록 껍질을 나눕니다. 두 분할은 큰 것과 작은 것을 맞바꾸며 짝을 이룹니다. 증명에서 지수들의 볼록 껍질이 빈틈없이 덮인다는 부분은 선형계획법의 쌍대성에서 나옵니다. 마지막으로 [[tropical-hypersurface-examples|열대 초곡면의 예]]에서 평면의 그림을 직접 그려 보세요. 종이에 지수와 곡선을 나란히 그리면 어느 변과 어느 선이 수직인지 눈에 들어옵니다.

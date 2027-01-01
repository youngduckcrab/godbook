# 그림을 넣을 항목의 후보

이미 쓴 항목 가운데 그림이 이해를 실제로 돕는 것의 목록이다. 그림을 만드는 세션은 위에서부터 골라 만들고, 만든 줄의 `[ ]` 를 `[x]` 로 바꾼다.

**고른 방법.** 119개 강의의 단원마다 항목의 id 를 모두 훑어 후보를 추리고, id 만으로 그릴 것이 분명하지 않은 것과 예시 항목은 제목과 요약(일부는 본문의 예시)을 읽어 정했다. 항목 전체를 통독하지는 않았다. 그러므로 "그릴 것"은 제안이고, 그리기 전에 그 항목의 진술과 예시에서 매개변수와 기호를 확인한다.

**개수.** 모두 410개: A 82개, B 228개, C 100개. 이 가운데 조작할 수 있게 만들 것으로 꼽은 것은 114개이다. **첫 묶음 15개를 만들었고(2027-01-01) 395개가 남았다: A 69개, B 226개, C 100개.** 첫 묶음의 "그릴 것"은 처음의 제안이라 실제로 그린 것과 조금 다를 수 있다.

- **A** 그림 없이는 이해가 크게 어렵다.
- **B** 그림이 뚜렷이 돕는다.
- **C** 있으면 좋다.

등급 안에서는 앞쪽이 더 급한 것이다. 앞쪽 몇십 개는 하나씩 순서를 정했고, 그 뒤는 비슷한 주제끼리 모아 두었으므로 순서가 대략이다.

**뺀 기준.**
- 그림이 꾸밈에 그치는 것. 글과 식이 이미 다 말하는 것.
- 아무 집합이나 둥근 덩어리로 그리게 되는 것.
- 옆 항목의 그림에서 증명의 한 단계만 다루는 것. 한 생각에 그림 하나를 두고, 그 생각이 가장 잘 드러나는 항목을 골랐다.
- 가환 그림처럼 본문의 식으로 이미 적히는 것.

**표의 강의 id** 는 그 항목이 처음 나오는 강의이다. 여러 강의가 함께 쓰는 항목도 한 번만 적었다. **정적/조작**: 기본은 정적이고, 무엇을 움직이면 더 배우는 것만 조작으로 적고 움직일 것을 붙였다. **2027-01-01 뒤로는 "정적"이라고 적힌 것도 의미 있는 변수가 있으면 독자가 바꾸게 만든다(`docs/figures.md` 의 기준).**

## A. 그림 없이는 이해가 크게 어렵다 (82개)

| 완료 | id | 제목 | 강의 | 그릴 것 | 정적/조작 |
|---|---|---|---|---|---|
| [x] | reidemeister-moves | 라이데마이스터 움직임 | knot-theory-intro | 세 가지 움직임의 전과 후를 가닥 그림으로 나란히 | 정적으로 만듦 |
| [ ] | seventeen-wallpaper-groups | 벽지군은 열일곱 가지 | symmetry-of-plane-and-space | 열일곱 종류의 무늬를 작은 칸으로 늘어놓고 칸마다 격자, 회전 중심(2·3·4·6), 거울, 미끄럼 거울을 표시 | 정적 |
| [x] | planar-equilibrium-types | 평면의 평형점의 종류 | dynamical-systems-intro | 고윳값 꼴마다의 위상 그림(결절, 안장, 초점, 중심, 퇴화)을 대각합·행렬식 평면 위에 배치 | 조작으로 만듦 |
| [x] | mandelbrot-set | 망델브로 집합 | fractal-geometry-intro | c 평면에서 zₙ 의 절댓값이 2 를 넘을 때까지의 횟수로 칠한 그림, 실수축의 −2 와 1/4 표시 | 조작으로 만듦 |
| [x] | nine-point-circle | 구점원 | euclidean-geometry | 예각삼각형의 세 변의 중점, 세 수선의 발, 수심과 꼭짓점의 중점 세 개를 지나는 원과 그 중심 | 조작으로 만듦 |
| [ ] | koch-curve | 코흐 곡선 | fractal-geometry-intro | 0단계부터 5단계까지의 꺾은선 | 조작: 단계 수를 바꾸며 길이 (4/3)ⁿ 을 함께 보인다 |
| [ ] | tiling-by-a-reflection-polygon | 반사 다각형의 타일 깔기 | hyperbolic-geometry-intro | 각이 π/2, π/3, π/7 인 쌍곡 삼각형을 반사해 채운 원판, 낱말의 길이로 칠함 | 정적 |
| [ ] | pendulum-equation | 진자의 방정식 | dynamical-systems-intro | 각과 각속도 평면의 에너지 준위선, 분리선, 도는 운동과 흔들리는 운동 | 정적 |
| [ ] | link-diagram-examples | 다이어그램의 예 | knot-theory-intro | 오른손 세잎매듭, 8자 매듭, 호프 연환과 두 가상 연환을 교차점 번호와 함께(가상 교차점은 동그라미로 표시) | 정적 |
| [x] | dirichlet-convergence-at-a-jump | 점프에서의 수렴 | fourier-series | 계단함수의 푸리에 부분합 N = 1, 5, 25 와 뜀의 가운데 값 | 조작으로 만듦 |
| [ ] | five-regular-polyhedra | 다섯 정다면체의 존재 | symmetry-of-plane-and-space | 정다면체 다섯과 꼭짓점·모서리·면의 수, (p, q) | 정적 |
| [ ] | universal-covering | 보편 피복 | free-groups-and-covering-spaces | 두 원의 쐐기의 보편 피복인 4-정칙 나무를 가지 길이를 줄여 네 단계까지 | 정적 |
| [ ] | coverings-of-wedge-of-two-circles | 두 원의 쐐기공간의 피복 | free-groups-and-covering-spaces | 두 원의 쐐기를 덮는 2겹·3겹 그래프 여섯, 변을 x 와 y 의 색과 방향으로 표시 | 정적 |
| [ ] | disc-model-of-hyperbolic-distance | 원판 모형 | hyperbolic-geometry-intro | 원판 모형에서 간격이 같은 쌍곡 거리의 동심원과 직선 몇 개, 케일리 변환으로 옮긴 상반평면의 같은 그림 | 정적 |
| [ ] | hyperbolic-line | 쌍곡 직선 | hyperbolic-geometry-intro | 상반평면의 세로 반직선과 실수축에 중심을 둔 반원들, 두 점을 지나는 하나뿐인 직선 | 조작: 두 점을 끌면 그 둘을 지나는 반원이 바뀐다 |
| [ ] | logistic-map | 로지스틱 사상 | dynamical-systems-intro | y = μx(1−x) 와 대각선 위의 거미줄 그림(μ = 0.8, 2.6, 3.2) | 조작: μ 와 출발점을 바꾸면 수렴에서 주기 2 로 바뀐다 |
| [ ] | inversion-of-lines-and-circles | 반전과 직선, 원 | euclidean-geometry | 중심을 지나지 않는 직선은 원으로, 지나는 원은 직선으로 가는 네 경우 | 조작: 직선이나 원을 반전의 중심 쪽으로 끌면 상이 원에서 직선으로 바뀐다 |
| [x] | steiner-chain | 두 원 사이에서 차례로 접하는 원 | euclidean-geometry | 동심원 사이의 원 여섯 개와 그것을 반전한 중심이 다른 두 원 사이의 사슬 | 조작으로 만듦 |
| [ ] | torus | 원환면 | topology-2 | 정사각형의 마주 보는 변을 붙이는 과정과 ℝ³ 의 회전 원환면 | 정적 |
| [ ] | fundamental-groups-of-torus-and-klein-bottle | 원환면과 클라인 병의 기본군의 표시 | free-groups-and-covering-spaces | 변에 화살표와 글자를 붙인 정사각형 둘과 그 테두리 낱말 aba⁻¹b⁻¹, abab⁻¹ | 정적 |
| [ ] | topologists-sine-curve | 위상수학자의 사인곡선 | topology-2 | sin(1/x) 의 그래프와 x = 0 위의 세로 선분, 원점 근처의 확대 | 정적 |
| [ ] | tropical-plane-curve | 평면 열대 곡선의 마디와 변 | tropical-geometry-intro | 열대 직선, 이차곡선, 삼차곡선과 쌍대 분할 | 조작: 계수를 바꾸면 곡선과 분할이 함께 바뀐다 |
| [ ] | root-system | 근계 | lie-algebras-and-root-systems | A₂, B₂, G₂ 와 A₁×A₁ 의 평면 그림 | 정적 |
| [ ] | stereographic-projection | 입체사영 | complex-analysis-3 | 구면과 복소평면, 북극에서 그은 직선 몇 개와 위선·경선의 상 | 정적 |
| [ ] | elementary-biholomorphic-maps | 기본 함수가 주는 쌍정칙 함수 | complex-analysis-3 | z², exp z, 1/z, 케일리 변환이 직교하는 모눈을 옮긴 모습, 전후 나란히 | 정적 |
| [ ] | fundamental-domain-of-sl2z | SL₂(ℤ) 의 기본 영역 | modular-forms-intro | 기본 영역과 S, T 로 옮긴 조각 열 몇 개, 꼭짓점 i 와 ρ | 정적 |
| [ ] | filled-julia-set | z²+c 의 채워진 줄리아 집합 | fractal-geometry-intro | c = 0, −1, −0.12+0.75i, i 쯤과 집합이 흩어지는 c 하나의 채운 줄리아 집합 | 정적 |
| [x] | sierpinski-triangle | 시에르핀스키 삼각형 | fractal-geometry-intro | 세 사상을 0~6번 되풀이한 그림과 세 조각의 색 구분 | 조작으로 만듦 |
| [ ] | poincare-bendixson-theorem | 푸앵카레–벤딕손 정리 | plane-topology | 평형점이 없는 띠에 갇힌 해가 주기해로 감겨 가는 모습과 횡단 선분의 도착점 | 정적 |
| [ ] | examples-of-theorema-egregium | 빼어난 정리의 예 | differential-geometry-of-surfaces | 현수면이 나선면으로 휘는 다섯 단계와 그 위의 같은 좌표선 | 조작: 움직이는 것은 휘는 정도를 나타내는 각 |
| [ ] | covering-map | 피복 사상 | homotopy-and-fundamental-group | 실수 직선의 나선이 원을 덮는 그림, 고르게 덮이는 호와 그 위의 조각들 | 정적 |
| [ ] | jordan-curve-theorem | 조르당 곡선 정리 | plane-topology | 미로처럼 꼬인 다각형 곡선의 안쪽과 바깥쪽을 칠함, 반직선이 만나는 횟수 | 조작: 점을 끌면 안인지 밖인지와 교차 횟수가 나온다 |
| [ ] | winding-number | 감는 수 | homotopy-and-fundamental-group | 점 둘레를 0, 1, 2, −1 번 도는 닫힌 곡선과 편각의 들어올림 그래프 | 조작: 기준점을 끌어 곡선을 넘을 때마다 감는 수가 1씩 바뀐다 |
| [ ] | lotka-volterra-system | 로트카–볼테라 방정식 | dynamical-systems-intro | 제1사분면의 닫힌 궤도들과 평형점, 시간에 따른 두 값의 그래프 | 정적 |
| [ ] | fourier-partial-sums | 푸리에 급수의 부분합 | fourier-series | 톱니 모양 함수와 부분합 N = 1, 2, 4, 8, 더해지는 사인 물결 | 조작: 움직이는 것은 항의 수 N |
| [x] | inscribed-angle-theorem | 원주각과 중심각 | euclidean-geometry | 한 현에 대한 원주각 셋과 중심각, 반대쪽 호의 경우 | 조작으로 만듦 |
| [x] | addition-on-elliptic-curve | 타원곡선의 덧셈 | elliptic-curves-intro | y² = x³ − 2x + 2 꼴의 실곡선에서 두 점의 합, 배점, 서로 반대인 두 점의 세 경우 | 조작으로 만듦 |
| [ ] | morley-theorem | 몰리의 삼등분선 정리 | euclidean-geometry | 각의 삼등분선 여섯 개와 가운데 정삼각형 | 조작: 꼭짓점을 끌어도 가운데 삼각형은 정삼각형이다 |
| [x] | classification-of-frieze-groups | 띠무늬군의 분류 | symmetry-of-plane-and-space | 두 줄에 점을 찍은 일곱 띠무늬와 저마다의 대칭 표시 | 정적으로 만듦 |
| [x] | regular-hyperbolic-tilings | 쌍곡 정다각형의 타일 깔기 | hyperbolic-geometry-intro | 원판 모형의 (n, k) = (5, 4), (7, 3), (4, 5) 타일 깔기 | 조작으로 만듦 |
| [ ] | rotation-system | 다트와 회전계 | graph-theory-2 | 꼭짓점마다 변의 순환 순서를 화살표로 적은 K₄, 다음 변을 찾는 규칙 | 정적 |
| [ ] | classification-of-connected-dynkin-diagrams | 연결된 딘킨 도형의 분류 | lie-algebras-and-root-systems | A_n 부터 G₂ 까지의 딘킨 도형과 화살표 방향 | 정적 |
| [ ] | covering-relation-and-hasse-diagram | 바로 위에서 덮는 관계와 하세 도형 | posets-and-matroids | 12 의 약수, {1,2,3} 의 부분집합, N₅ 의 하세 도형 | 정적 |
| [ ] | problem-of-apollonius | 아폴로니우스 문제 | euclidean-geometry | 떨어진 세 원과 그것에 접하는 여덟 원, 안팎으로 접하는 부호로 묶은 네 쌍 | 정적 |
| [ ] | feuerbach-theorem | 포이어바흐 정리 | euclidean-geometry | 구점원과 내접원, 방접원 셋이 접하는 그림과 접점 네 개 | 정적 |
| [ ] | dirichlet-kernel | 디리클레 핵 | fourier-series | N = 3, 8 인 디리클레 핵의 그래프와 절댓값 아래의 넓이 | 조작: 움직이는 것은 N |
| [ ] | euler-line | 무게중심과 수심, 오일러 직선 | euclidean-geometry | 외심, 무게중심, 수심이 놓인 직선과 1 : 2 의 비 | 조작: 꼭짓점을 끈다 |
| [ ] | power-of-a-point | 점의 원에 대한 방멱 | euclidean-geometry | 원 안의 점과 밖의 점에서 그은 두 할선, 밖의 점에서 그은 접선의 길이 | 조작: 점과 할선을 돌려도 두 길이의 곱이 그대로이다 |
| [ ] | torus-knots | 토러스 매듭 | knot-theory-intro | (2, 3), (2, 5), (3, 4) 토러스 매듭의 땋임 닫힘과 원환면 위의 그림 | 정적 |
| [x] | tricoloring-examples | 세잎매듭은 자명하지 않다 | knot-theory-intro | 세잎매듭의 3-색칠과 교차점에서의 조건 2y = x + z | 조작으로 만듦 |
| [ ] | unoriented-diagram-and-smoothing | 방향을 잊은 다이어그램과 풀기 | knot-theory-intro | 교차점 하나의 두 가지 풀기와 세잎매듭의 여덟 상태, 상태마다 원의 개수 | 정적 |
| [ ] | planar-rotation-system | 평면 회전계 | graph-theory-2 | K₄ 의 평면 회전계와 면을 도는 걸음, 회전 하나를 뒤집어 면의 수가 줄어든 경우 | 정적 |
| [x] | five-plane-lattice-types | 평면 격자의 다섯 유형 | symmetry-of-plane-and-space | 빗꼴, 직사각, 마름모, 정사각, 육각 격자의 점과 기저, 가장 짧은 벡터, 거울 | 조작으로 만듦 |
| [ ] | brachistochrone | 최단강하선 | calculus-of-variations-intro | 두 점을 잇는 사이클로이드, 직선, 원호와 같은 시각의 구슬의 자리 | 조작: 시간을 움직여 세 구슬을 견준다 |
| [ ] | minimal-surface-of-revolution | 최소 회전면 | calculus-of-variations-intro | 두 원 사이의 현수선 둘과 두 원판, 거리가 멀어지면 현수면이 사라지는 그림 | 조작: 움직이는 것은 두 원 사이의 거리 |
| [ ] | kepler-orbits-and-hodograph | 케플러 문제의 자취와 속도의 원 | classical-mechanics-intro | 타원 궤도와 속도벡터의 끝이 그리는 원, 같은 시각의 점끼리 대응 | 조작: 움직이는 것은 궤도 위의 점 |
| [ ] | frenet-frame | 프레네 틀 | differential-geometry-of-curves | 나선 위의 몇 점에서 접선·주법선·종법선 벡터 | 조작: 매개변수를 움직이면 틀이 돈다 |
| [ ] | gauss-curvature-and-local-shape | 가우스 곡률의 부호와 접평면 근처의 모양 | differential-geometry-of-surfaces | K > 0, K < 0, K = 0 인 점에서 곡면과 접평면의 위치 | 정적 |
| [ ] | morse-functions-and-index-sum | 모스 함수의 임계점과 지표의 합 | differential-topology-intro | 세운 원환면 위의 높이함수, 임계점 네 개와 높이마다의 준위 곡선 | 조작: 높이를 올리며 아래쪽 집합이 바뀌는 것을 본다 |
| [ ] | index-of-an-isolated-zero | 고립 영점의 지표 | differential-topology-intro | 지표 1(샘, 소용돌이), −1(안장), 2(쌍극)인 벡터장과 원을 한 바퀴 돌 때의 벡터의 회전 | 정적 |
| [ ] | simplex-method-examples | 심플렉스 방법의 예 | convexity-and-linear-programming | 두 변수 문제 셋의 가능 영역과 심플렉스 방법이 옮겨 가는 꼭짓점 | 정적 |
| [ ] | pick-theorem | 픽의 정리 | convex-polytopes-and-lattice-points | 격자다각형 하나의 내부점과 경계점, 기본 삼각형 분할 | 조작: 꼭짓점을 격자점으로 끌면 세 수가 바뀐다 |
| [ ] | desargues-theorem | 데자르그 정리 | plane-algebraic-curves | 한 점에서 본 두 삼각형과 대응변의 세 교점이 놓인 직선 | 조작: 꼭짓점을 끈다 |
| [ ] | pascal-theorem | 파스칼 정리와 그 역 | plane-algebraic-curves | 타원에 내접한 육각형과 대변의 세 교점이 놓인 직선 | 조작: 타원 위의 점을 끈다 |
| [ ] | group-law-on-a-plane-cubic | 삼차곡선 위의 군 | plane-algebraic-curves | 매끄러운 삼차곡선에서 현과 접선으로 더하기, 기준점이 무한원점이 아닌 경우 | 정적 |
| [ ] | singular-point-examples | 특이점의 예 | plane-algebraic-curves | 마디 삼차곡선, 첨점 삼차곡선, 특이점이 셋인 사차곡선의 실수점과 접선 | 정적 |
| [ ] | minkowski-convex-body-theorem | 민코프스키 볼록체 정리 | number-fields | 정수 격자 위의 원점 대칭 볼록집합, 절반으로 줄여 옮긴 것의 겹침 | 조작: 타원의 모양과 넓이를 바꿔 4 를 넘으면 격자점이 들어온다 |
| [ ] | partial-derivatives-without-differentiability | 방향 미분계수가 모두 있어도 미분가능하지 않은 예 | multivariable-analysis | x³/(x²+y²) 의 곡면과 원점에서 편도함수가 정하는 평면, 모든 방향의 접선이 평면을 이루지 않음 | 정적 |
| [ ] | newton-method | 뉴턴 방법 | numerical-analysis-intro | 볼록함수의 접선을 따라 근으로 가는 네 단계와 되풀이에 갇히는 출발점 | 조작: 움직이는 것은 출발점 |
| [ ] | runge-phenomenon | 룽게 현상 | numerical-analysis-intro | 1/(1+25x²) 의 등간격 보간 5, 9, 13 차와 체비쇼프 마디 보간 | 조작: 움직이는 것은 마디의 수와 배치 |
| [ ] | burgers-equation | 버거스 방정식의 초깃값 문제 | partial-differential-equations | 특성직선이 모이는 x-t 평면과 그래프가 가팔라져 서는 시각까지의 모습 | 조작: 움직이는 것은 시각 |
| [ ] | franklin-involution | 프랭클린의 대합 | partitions-and-q-series | 분할의 가장 작은 부분과 오른쪽 비탈을 옮기는 두 경우와 옮길 수 없는 오각수 모양 | 정적 |
| [ ] | plane-partition | 평면 분할 | partitions-and-q-series | 칸 위에 쌓은 정육면체 더미와 같은 것을 나타내는 마름모 타일 그림 | 정적 |
| [ ] | persistent-homology-of-a-filtration | 단체 복합체의 여과의 지속 호몰로지 | quiver-representations-intro | 꼭짓점과 삼각형을 더해 가는 복합체의 단계와 그 아래에 맞춰 놓은 바코드 | 조작: 단계를 넘기면 막대가 생기고 끝난다 |
| [ ] | tropical-bezout-theorem | 열대 베주 정리 | tropical-geometry-intro | 열대 직선과 이차곡선이 두 점에서, 두 이차곡선이 네 점에서 만나는 그림과 점마다의 중복도 | 조작: 한 곡선을 끌어도 중복도의 합이 그대로이다 |
| [ ] | kramers-wannier-duality | 크라머르스–바니어 쌍대성 | statistical-mechanics-intro | 격자와 쌍대 격자, 짝수 변 집합과 스핀을 가르는 등고선의 대응 | 정적 |
| [ ] | rectangle-crossing-duality | 직사각형 건너기의 쌍대성 | statistical-mechanics-intro | 열린 변의 건너기가 없으면 쌍대 격자에 위아래 건너기가 있는 작은 직사각형의 예 | 정적 |
| [ ] | bernoulli-percolation | 베르누이 스며들기 | statistical-mechanics-intro | p = 0.35, 0.5, 0.65 인 정사각 격자와 가장 큰 덩어리의 색 | 조작: 같은 난수에서 p 를 올리면 덩어리가 합쳐진다 |
| [ ] | walk-reflection-principle | 걷기의 반사 원리 | random-walks-and-electric-networks | 걸음의 그래프를 처음 닿은 시각 뒤로 뒤집은 그림 | 정적 |
| [ ] | row-insertion-into-tableau | 타블로에 넣기 | representation-theory-of-symmetric-groups | 타블로에 숫자 하나를 넣을 때 줄마다 밀려나는 칸의 단계 | 정적 |
| [ ] | barycentric-subdivision | 무게중심 세분 | simplicial-homology-2 | 삼각형의 한 번, 두 번 무게중심 세분과 작은 삼각형에 대응하는 면의 사슬 | 정적 |
| [ ] | seven-vertex-torus-complex | 꼭짓점 일곱인 원환면 모양 복합체 | simplicial-homology | 정사각형에 펼친 꼭짓점 일곱 개의 원환면과 삼각형 14 개, 같은 이름의 꼭짓점 표시 | 정적 |

## B. 그림이 뚜렷이 돕는다 (228개)

| 완료 | id | 제목 | 강의 | 그릴 것 | 정적/조작 |
|---|---|---|---|---|---|
| [ ] | limit-cycle-example | 단위원으로 다가가는 해 | dynamical-systems-intro | 단위원과 안팎에서 감겨 가는 해 | 정적 |
| [ ] | braid-group | 땋임군 | knot-theory-intro | 생성원, 곱, 관계 둘을 가닥 그림으로 | 정적 |
| [ ] | linking-number | 두 성분의 연결수 | knot-theory-intro | 부호 있는 교차점의 규칙과 호프 연환, 두 번 감긴 연환 | 정적 |
| [ ] | hawaiian-earring | 하와이 귀걸이 | free-groups-and-covering-spaces | 반지름 1/n 인 원들이 한 점에 모인 그림 | 정적 |
| [ ] | circle-of-apollonius | 거리의 비가 일정한 점 | euclidean-geometry | 거리의 비 1/3, 1/2, 1, 2, 3 의 원과 직선 | 정적 |
| [ ] | polar-of-a-polytope | 극쌍대 | convex-polytopes-and-lattice-points | 정육면체와 팔면체, 오각형과 그 극 | 조작: 꼭짓점을 끌면 극의 변이 움직인다 |
| [ ] | taylor-polynomial | 테일러 다항식 | series-and-power-series | sin 과 ln(1+x) 의 테일러 다항식 1, 3, 5, 9 차 | 조작: 움직이는 것은 차수 |
| [ ] | uniform-convergence | 고른 수렴 | metric-spaces-and-completeness | xⁿ 과 고르게 수렴하는 열의 그래프를 극한의 ε 띠와 함께 | 조작: 움직이는 것은 n |
| [ ] | horocycle | 호로사이클 | hyperbolic-geometry-intro | 상반평면과 원판 모형의 호로사이클 몇 개와 그것에 수직인 직선들 | 정적 |
| [ ] | hyperbolic-cycles | 원과 호로사이클과 등거리곡선 | hyperbolic-geometry-intro | 직선 하나와 같은 거리의 등거리곡선, 원, 호로사이클을 원판 하나에 견줌 | 정적 |
| [ ] | classification-of-hyperbolic-isometries | 대각합과 고정점에 의한 분류 | hyperbolic-geometry-intro | 타원, 포물, 쌍곡 등거리사상이 점을 옮기는 궤도 곡선 세 그림 | 정적 |
| [ ] | angle-sum-of-a-hyperbolic-triangle | 쌍곡 삼각형의 각의 합 | hyperbolic-geometry-intro | 작은 삼각형부터 이상 삼각형까지의 내각의 합 | 조작: 꼭짓점을 경계 쪽으로 끌면 합이 줄어든다 |
| [ ] | singular-value-decomposition | 특잇값 분해 | linear-algebra-3 | 단위원이 회전, 늘이기, 회전으로 타원이 되는 네 단계 | 정적 |
| [ ] | path-homotopy | 경로 호모토피와 경로류 | homotopy-and-fundamental-group | 끝점이 같은 두 경로 사이의 중간 경로들과 구멍이 있으면 막히는 경우 | 정적 |
| [ ] | deformation-retraction | 변형 수축 | homotopy-and-fundamental-group | 구멍 뚫린 평면과 원환이 원으로 오그라드는 화살표 | 정적 |
| [ ] | examples-of-parametrized-surfaces | 매개 곡면의 예 | differential-geometry-of-surfaces | 그래프, 구면, 원기둥, 원뿔, 나선면, 회전 원환면과 좌표선, 정칙이 아닌 점 표시 | 정적 |
| [ ] | takagi-function | 타카기 함수 | fractal-geometry-intro | 부분합 n = 1, 2, 4, 10 의 그래프 | 조작: 움직이는 것은 항의 수 |
| [ ] | weierstrass-function | 바이어슈트라스 함수 | fractal-geometry-intro | 부분합의 그래프와 한 점을 여러 배로 확대한 창 셋 | 정적 |
| [ ] | chaos-game | 카오스 게임 | fractal-geometry-intro | 시에르핀스키 삼각형으로 모이는 점 100, 1000, 20000 개 | 조작: 점을 더 찍는다 |
| [ ] | shape-of-the-mandelbrot-set | 망델브로 집합 속의 심장형과 원판 | fractal-geometry-intro | 심장형과 중심 −1, 반지름 1/4 인 원판, 닿는 점 −3/4 | 정적 |
| [ ] | wallpaper-examples | 점의 좌표로 만든 벽지 무늬 | symmetry-of-plane-and-space | 바둑판, 벌집, 엇갈린 벽돌, 청어뼈, 바구니 무늬와 대칭 요소 | 정적 |
| [ ] | wallpaper-groups-with-many-reflections | 회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형 | symmetry-of-plane-and-space | p3m1 과 p31m, p4m 과 p4g 를 나란히, 거울과 회전 중심의 자리 | 정적 |
| [ ] | annulus-and-mobius-complexes | 원환 모양과 뫼비우스 띠 모양 복합체 | simplicial-homology | 띠를 그대로 붙인 것과 비틀어 붙인 것의 삼각형 분할과 경계 | 정적 |
| [ ] | simplicial-approximation | 단체 근사 | simplicial-homology-2 | 휜 경로를 세분한 꼭짓점에서 꺾은선으로 바꾼 전후 | 정적 |
| [ ] | durfee-square-identity | 더피 정사각형 | partitions-and-q-series | 분할의 영 그림 속 가장 큰 정사각형과 오른쪽·아래의 작은 분할 | 정적 |
| [ ] | young-diagram | 영 그림과 켤레 분할 | representation-theory-of-symmetric-groups | 분할 (4,2,1) 의 그림과 켤레 | 정적 |
| [ ] | robinson-schensted-correspondence | 로빈슨–셴스테드 대응 | representation-theory-of-symmetric-groups | 순열 하나의 삽입 타블로와 기록 타블로의 단계별 쌍 | 조작: 순열을 바꿔 넣는다 |
| [ ] | hook-length-formula | 훅 길이 공식 | representation-theory-of-symmetric-groups | 칸마다 훅 길이를 적은 영 그림과 훅 하나 | 정적 |
| [ ] | dual-subdivision | 쌍대 분할 | tropical-geometry-intro | 뉴턴 다각형의 분할과 곡선의 변·꼭짓점의 수직 대응 | 정적 |
| [ ] | effective-potential | 유효 퍼텐셜과 원운동 | classical-mechanics-intro | 케플러 유효 퍼텐셜의 그래프와 에너지 준위 셋, 준위마다의 궤도 | 조작: 움직이는 것은 에너지 |
| [ ] | k5-and-k33-have-no-planar-rotation-system | K₅와 K₃,₃은 평면 회전계를 갖지 않는다 | graph-theory-2 | K₅ 와 K₃,₃ 의 그림, 변 하나만 빼면 평면에 그려지는 모습 | 정적 |
| [ ] | classification-of-plane-isometries | 평면의 등거리사상의 분류 | euclidean-geometry | 깃발 도형을 옮김, 회전, 반사, 미끄럼 반사한 네 그림 | 정적 |
| [ ] | incircle-and-excircles | 내접원과 방접원 | euclidean-geometry | 내접원 하나와 방접원 셋, 각의 이등분선 여섯 | 정적 |
| [ ] | radical-axis | 두 원의 근축과 세 원의 근심 | euclidean-geometry | 두 원의 위치 세 경우와 세 원의 근심 | 정적 |
| [ ] | ceva-theorem | 체바 정리 | euclidean-geometry | 한 점에서 만나는 세 직선과 변을 나누는 길이 여섯 | 조작: 안의 점을 끌면 세 비의 곱이 1 로 남는다 |
| [ ] | napoleon-theorem | 나폴레옹 정리 | euclidean-geometry | 세 변에 바깥으로 세운 정삼각형과 그 중심 셋 | 조작: 꼭짓점을 끈다 |
| [ ] | simson-line | 심슨 직선 | euclidean-geometry | 외접원 위의 점에서 세 변에 내린 수선의 발 셋 | 조작: 외접원 위의 점을 끌면 직선이 돈다 |
| [ ] | second-derivative-test-in-rn | 다변수 이계 판정법 | multivariable-analysis-2 | 극소, 극대, 안장의 곡면과 등고선 | 정적 |
| [ ] | implicit-function-theorem | 음함수 정리 | multivariable-analysis | 원에서 그래프가 되는 조각과 안 되는 점 (1, 0) | 정적 |
| [ ] | change-of-variables-theorem | 변수 바꾸기 정리 | multivariable-analysis-2 | 극좌표 사상이 작은 모눈 칸을 부채꼴 조각으로 옮기는 그림, 평행사변형 어림 | 정적 |
| [ ] | examples-of-rotation-index | 회전 지수의 예 | differential-geometry-of-curves | 타원 1, 8자 0, 리마송 2 인 곡선과 접벡터의 방향이 도는 횟수 | 정적 |
| [ ] | curvature-of-a-curve | 곡선의 곡률 | differential-geometry-of-curves | 곡선의 세 점에서의 접촉원 | 조작: 점을 움직인다 |
| [ ] | morse-lemma | 모스 보조정리 | differential-topology-intro | 지표 0, 1, 2 인 임계점 근처의 곡면과 준위 곡선 | 정적 |
| [ ] | preimage-of-a-regular-value | 정칙값의 역상 | differential-topology-intro | 원환면을 높이로 자른 단면: 정칙값에서는 원, 임계값에서는 8자 | 정적 |
| [ ] | argument-principle-on-circles | 원 위의 편각 원리 | complex-analysis-2 | 원 γ 와 그 상 f∘γ 가 0 둘레를 도는 횟수 | 조작: 반지름을 키우면 영점을 넘을 때 횟수가 바뀐다 |
| [ ] | casorati-weierstrass-theorem | 카소라티–바이어슈트라스 정리 | complex-analysis-2 | exp(1/z) 의 편각과 크기를 색으로 나타낸 원점 둘레 | 정적 |
| [ ] | roots-of-unity | 1 의 n제곱근 | complex-numbers | n = 3, 5, 8, 12 의 단위근과 정다각형 | 정적 |
| [ ] | principal-logarithm | 주 로그 | complex-analysis | 자른 평면에서 ln 의 허수부의 높이 그림과 음의 실수축에서의 뜀 | 정적 |
| [ ] | trapping-region | 해를 가두는 영역과 주기해 | plane-topology | 두 원 사이의 고리와 경계에서 안으로 향하는 벡터장 | 정적 |
| [ ] | one-parameter-equilibria | 매개변수에 따라 바뀌는 평형점 | dynamical-systems-intro | 세 방정식의 평형점을 매개변수 축 위에 그린 갈래 그림(안정은 실선, 불안정은 점선) | 조작: 매개변수를 움직이면 수직선 위의 화살표가 바뀐다 |
| [ ] | truncated-tent-maps | 잘린 텐트 사상 | dynamical-systems-intro | 텐트 사상의 1, 2, 3 번 반복의 그래프와 꼭대기를 자른 사상 | 정적 |
| [ ] | uniform-convergence-and-integral | 고른 수렴과 적분 | metric-spaces-and-completeness | 넓이는 1 인 채 좁아지는 삼각형 봉우리 열 | 정적 |
| [x] | darboux-sums | 다르부 하합과 상합 | riemann-integral | 그래프의 위·아래 직사각형 n = 4, 8, 16 | 조작으로 만듦 |
| [ ] | gradient-descent | 경사하강법 | convex-optimization-intro | 길쭉한 타원 등고선 위의 지그재그 길, 걸음 크기 셋 | 조작: 움직이는 것은 걸음 크기 |
| [ ] | euler-methods | 오일러 방법과 후진 오일러 방법 | numerical-analysis-intro | 해의 곡선군과 앞·뒤 오일러 꺾은선 | 조작: 움직이는 것은 걸음 크기 |
| [ ] | central-limit-theorem | 중심극한정리 | central-limit-theorem | 주사위 눈의 합 n = 1, 2, 5, 30 의 표준화 막대와 정규 곡선 | 조작: 움직이는 것은 n |
| [ ] | lattice-ising-model | 격자 위의 이징 모형과 경계 조건 | statistical-mechanics-intro | β 가 작을 때, 임계 근처, 클 때의 스핀 배치 | 조작: 움직이는 것은 β |
| [ ] | gaussian-primes | 가우스 정수의 기약원 | ring-theory-2 | 절댓값이 20 이하인 가우스 소수를 평면에 찍은 그림 | 정적 |
| [ ] | dalembert-formula | 달랑베르 공식 | partial-differential-equations | 처음 봉우리가 반씩 갈라져 양쪽으로 가는 모습, 특성선 두 개 | 조작: 움직이는 것은 시각 |
| [ ] | vibrating-string | 양 끝을 붙잡은 줄 | partial-differential-equations | 당겼다 놓은 줄의 한 주기 여덟 순간 | 조작: 움직이는 것은 시각 |
| [ ] | elliptic-kepler-motion | 타원 운동과 케플러 방정식 | classical-mechanics-intro | 타원과 바깥 원의 이심 이각, 같은 시간에 쓸린 넓이 두 조각 | 조작: 움직이는 것은 시각 |
| [ ] | bloch-ball | 블로흐 공 | quantum-information-intro | 공의 두 극인 표준 상태 둘, 적도의 중첩 상태, 안쪽의 섞인 상태 | 조작: 점을 끌면 밀도행렬이 바뀐다 |
| [ ] | brouwer-fixed-point-theorem-dim-2 | 2차원 브라우어 고정점 정리 | homotopy-and-fundamental-group | 고정점이 없다고 할 때 f(x) 에서 x 로 그은 반직선이 원과 만나는 점으로 정하는 수축 | 정적 |
| [ ] | icosahedral-group-is-a5 | 정이십면체 회전군은 A₅ 와 동형이다 | symmetry-of-plane-and-space | 정이십면체의 회전축(위수 2·3·5)과 다섯 잉여류에 대응하는 다섯 정육면체의 색 | 정적 |
| [ ] | octahedral-rotation-group | 정팔면체 회전군 | symmetry-of-plane-and-space | 정육면체의 회전축 세 종류와 대각선 네 개 | 정적 |
| [ ] | six-vertex-projective-plane-complex | 꼭짓점 여섯인 사영평면 모양 복합체 | simplicial-homology | 마주 보는 점을 붙인 육각형에 펼친 삼각형 10 개 | 정적 |
| [ ] | closure-of-a-braid-word | 땋임 낱말의 닫힘 | knot-theory-intro | σ₁³ 과 (σ₁σ₂⁻¹)² 의 땋임과 그 끝을 이어 얻는 세잎매듭, 8자 매듭 | 정적 |
| [ ] | skein-relation | 존스 다항식의 스켕 관계 | knot-theory-intro | 교차점 하나만 다른 세 그림과 세잎매듭의 계산 나무 | 정적 |
| [ ] | fejer-kernel | 페예르 핵 | fourier-series | N = 3, 8 인 페예르 핵을 디리클레 핵과 겹쳐 그려 음수가 되지 않음을 보임 | 정적 |
| [ ] | dirichlet-domain | 디리클레 영역 | hyperbolic-geometry-intro | 이산군의 궤도 점과 수직이등분선으로 잘라 낸 영역 | 조작: 중심을 끌면 영역의 꼴이 바뀐다 |
| [ ] | convex-conjugate | 켤레함수 | convex-optimization-intro | 볼록함수의 그래프와 기울기 s 인 받침선, 세로축 절편 −f*(s) | 조작: 움직이는 것은 기울기 s |
| [ ] | farkas-lemma | 파르카스 보조정리 | convexity-and-linear-programming | 평면에서 b 가 열벡터들의 원뿔에 드는 경우와 분리 직선이 있는 경우 | 조작: b 를 끈다 |
| [ ] | half-open-decomposition | 반열린 분해 | convex-polytopes-and-lattice-points | 오각형의 삼각형 분할에서 일반 위치의 점이 못 보는 변만 남긴 반열린 조각들 | 정적 |
| [ ] | pappus-theorem | 파포스 정리 | plane-algebraic-curves | 두 직선 위의 세 점씩과 세 교점이 놓인 직선 | 조작: 점을 끈다 |
| [ ] | gauss-reduced-basis-in-the-plane | 평면 격자의 가우스 축소 기저 | geometry-of-numbers-intro | 격자 하나의 긴 기저에서 줄인 기저까지의 단계와 줄인 영역 | 조작: 둘째 벡터를 끌면 줄이는 단계가 다시 계산된다 |
| [ ] | absolute-stability-region | 절대 안정 영역 | numerical-analysis-intro | 앞·뒤 오일러 방법과 룽게–쿠타 방법의 안정 영역을 복소평면에 겹침 | 정적 |
| [ ] | four-point-theorem | 네 점 정리 | tropical-geometry-intro | 네 점을 잇는 나무의 세 모양과 거리의 합 셋 가운데 큰 둘이 같은 까닭 | 정적 |
| [ ] | deterministic-finite-automaton | 결정적 유한 오토마톤 | automata-and-formal-languages | 상태 셋인 오토마톤의 전이 그림과 단어 하나를 읽는 길 | 정적 |
| [ ] | digit-sets-as-attractors | 자릿수로 정한 집합 | fractal-geometry-intro | 칸토어 집합, 시에르핀스키 카펫처럼 자릿수로 정한 집합의 단계별 그림 | 정적 |
| [ ] | box-dimension-by-grids | 격자, 공, 떨어진 점으로 세기 | fractal-geometry-intro | 코흐 곡선 위의 모눈 세 크기와 만난 칸의 수, 로그–로그 점 | 조작: 움직이는 것은 칸의 크기 |
| [ ] | hausdorff-distance | 하우스도르프 거리 | fractal-geometry-intro | 두 콤팩트 집합과 서로를 덮는 부풀린 집합 둘 | 정적 |
| [ ] | besicovitch-set | 베시코비치 집합 | fractal-geometry-intro | 이진 전개로 배열한 선분들을 단계마다 그리고 부풀린 집합의 넓이를 적음 | 정적 |
| [ ] | angle-of-parallelism | 평행각 | hyperbolic-geometry-intro | 점에서 직선에 내린 수선과 만나지 않는 한계의 두 직선, 그 각 | 조작: 거리를 바꾸면 각이 90° 에서 0 으로 줄어든다 |
| [ ] | relative-position-of-hyperbolic-lines | 두 쌍곡 직선의 위치와 공통수선 | hyperbolic-geometry-intro | 만나는 두 직선, 끝점을 나누는 두 직선, 공통 수선이 있는 두 직선 | 정적 |
| [ ] | area-of-a-hyperbolic-triangle | 쌍곡 삼각형의 넓이 | hyperbolic-geometry-intro | 꼭짓점 하나가 무한원점인 삼각형과 일반 삼각형을 그 차로 나타낸 그림 | 정적 |
| [ ] | klein-model | 클라인 모형 | hyperbolic-geometry-intro | 같은 직선 셋을 원판 모형의 호와 클라인 모형의 현으로 나란히 | 정적 |
| [ ] | hyperbolic-circles-and-topology | 쌍곡원과 쌍곡 거리의 위상 | hyperbolic-geometry-intro | 쌍곡 중심과 유클리드 중심이 다른 원들, 같은 반지름 | 조작: 중심을 실수축으로 끈다 |
| [ ] | reflections-and-the-modular-group | 반사로 보는 모듈러 군 | hyperbolic-geometry-intro | 기본 영역의 반쪽 삼각형과 반사로 채운 상반평면 | 정적 |
| [ ] | inversion-in-a-circle | 원에 대한 반전 | euclidean-geometry | 중심에서 나가는 반직선 위의 짝 세 쌍과 모눈의 상 | 정적 |
| [ ] | triangle-from-given-parts | 주어진 변과 각으로 삼각형 정하기 | euclidean-geometry | 두 변과 끼지 않은 각이 주어질 때 삼각형이 0, 1, 2 개인 경우 | 조작: 움직이는 것은 마주 보는 변의 길이 |
| [ ] | reflection-in-a-line | 직선에 대한 반사 | euclidean-geometry | 직선에 대한 도형의 반사와 반사 둘의 합성이 회전이나 옮김인 경우 | 조작: 움직이는 것은 두 직선의 사이각 |
| [ ] | newtonian-equation-and-energy | 한 변수 뉴턴 방정식과 에너지 | dynamical-systems-intro | 퍼텐셜의 그래프와 아래에 맞춰 놓은 위상 평면의 준위선 | 정적 |
| [ ] | lotka-volterra-with-limited-growth | 증가에 한계가 있는 로트카–볼테라 방정식 | dynamical-systems-intro | 널클라인 두 직선과 평형점으로 감겨 드는 해 | 정적 |
| [ ] | linearization-examples | 선형화의 예와 선형화가 정하지 못하는 예 | dynamical-systems-intro | 선형화가 같은 세 방정식의 위상 그림(안으로 감김, 닫힌 궤도, 밖으로 감김) | 정적 |
| [ ] | attracting-and-repelling-fixed-points | 끌어당기는 고정점과 밀어내는 고정점 | dynamical-systems-intro | 기울기의 절댓값이 1 보다 작을 때와 클 때의 거미줄 그림 넷 | 정적 |
| [x] | logistic-map-period-two | 로지스틱 사상의 주기 2인 점 | dynamical-systems-intro | f 와 f² 의 그래프가 대각선과 만나는 점, μ = 2.8, 3.2, 3.5 | 조작으로 만듦 |
| [ ] | period-three-implies-all-periods | 주기 3이 있으면 모든 주기가 있다 | dynamical-systems-intro | 주기 3 인 세 점이 만드는 두 구간의 덮기 화살표 | 정적 |
| [ ] | dense-orbits-of-irrational-rotations | 무리수 회전의 조밀한 궤도 | dynamical-systems-intro | 원 위의 궤도 점 10, 50, 200 개, 유리수 각과 무리수 각 | 조작: 움직이는 것은 각과 점의 수 |
| [ ] | dense-but-not-equidistributed | 조밀하지만 등분포가 아닌 수열 | dynamical-systems-intro | log₂ n 의 소수 부분이 한 구간에 드는 비율이 오르내리는 그래프 | 정적 |
| [ ] | monotone-crossings | 횡단 선분을 지나는 차례 | plane-topology | 횡단 선분을 차례로 지나는 해와 선분이 이루는 닫힌 곡선 | 정적 |
| [ ] | winding-number-and-ray-crossings | 반직선을 건너는 횟수와 감는 수 | plane-topology | 8자 곡선과 반직선, 건널 때마다의 +1 과 −1 | 정적 |
| [ ] | theta-curve | θ-곡선 보조정리 | plane-topology | 닫힌 곡선의 안쪽을 호 하나가 둘로 나누는 그림 | 정적 |
| [ ] | two-drawings-of-one-graph | 한 그래프의 두 그림 | plane-topology | 같은 그래프의 두 그림과 면의 길이 3·7, 5·5 | 정적 |
| [ ] | faces-of-a-rotation-system | 회전계의 면 | graph-theory-2 | 변의 양쪽을 따라 면을 도는 걸음 | 정적 |
| [ ] | kempe-chain | 켐페 사슬과 맞바꾸기 | graph-theory-2 | 두 색 덩어리에서 색을 맞바꾸는 전후 | 정적 |
| [ ] | menger-theorem | 멩거 정리 | graph-theory-2 | 두 점을 잇는 겹치지 않는 경로 셋과 그것을 막는 꼭짓점 셋 | 정적 |
| [ ] | maximum-matching-and-augmenting-path | 최대 매칭과 증가 경로 | graph-theory-2 | 증가 경로에서 매칭 변을 뒤집는 전후 | 정적 |
| [ ] | strongly-regular-graph-examples | 강한 정칙 그래프의 예 | spectral-graph-theory | C₅, 페테르센 그래프, 3×3 룩 그래프, 삼각 그래프 | 정적 |
| [ ] | cups-and-caps | 컵과 캡 | ramsey-and-probabilistic-method | 컵과 캡의 예와 둘 다 작은 점 배치 | 정적 |
| [ ] | brianchon-theorem | 브리앙숑 정리와 그 역 | plane-algebraic-curves | 이차곡선에 외접한 육각형의 세 대각선이 만나는 점 | 정적 |
| [ ] | polar-line | 이차곡선이 정하는 극선 | plane-algebraic-curves | 점에서 그은 두 접선과 극선, 점이 안에 있을 때의 극선 | 조작: 점을 끈다 |
| [ ] | parametrization-of-a-conic | 기약 이차곡선의 매개화 | plane-algebraic-curves | 원 위의 한 점에서 그은 직선의 기울기와 둘째 교점 | 조작: 움직이는 것은 기울기 |
| [ ] | parametrization-of-singular-cubics | 특이점이 있는 삼차곡선의 매개화 | plane-algebraic-curves | 마디점과 첨점에서 그은 직선으로 매개화하는 그림 둘 | 정적 |
| [ ] | intersection-multiplicity-examples | 교점의 중복도 계산 | plane-algebraic-curves | 포물선과 접선, 마디점을 지나는 직선, 잎이 셋·넷인 곡선 | 정적 |
| [ ] | cayley-bacharach-theorem | 케일리–바카라크 정리 | plane-algebraic-curves | 두 삼차곡선의 아홉 점과 여덟 점을 지나는 셋째 삼차곡선 | 정적 |
| [ ] | signed-curvature | 부호 곡률 | differential-geometry-of-curves | S자 곡선에서 왼쪽·오른쪽으로 휘는 구간과 접선의 각의 그래프 | 정적 |
| [ ] | four-vertex-theorem-for-strictly-convex-curves | 강볼록 곡선의 네 꼭짓점 정리 | differential-geometry-of-curves | 타원과 달걀꼴의 곡률 그래프와 꼭짓점 넷 | 정적 |
| [ ] | principal-curvatures | 주곡률과 주방향 | differential-geometry-of-surfaces | 안장면의 한 점에서 법단면 곡선을 돌려 본 가장 크고 작은 휨 | 조작: 움직이는 것은 법단면의 각 |
| [ ] | gauss-map-and-integral-of-curvature | 가우스 사상과 곡률의 넓이 배율 | differential-geometry-of-surfaces | 곡면 조각과 단위구면 위의 가우스 상 | 정적 |
| [ ] | examples-of-gauss-curvature | 가우스 곡률의 예 | differential-geometry-of-surfaces | 포물면, 원숭이 안장, 유사구에 곡률의 부호를 색으로 | 정적 |
| [ ] | clairaut-relation | 클레로 관계 | differential-geometry-of-surfaces | 원환면 위의 측지선과 축까지의 거리, 되돌아가는 위선 | 정적 |
| [ ] | examples-of-geodesics | 측지선의 예 | differential-geometry-of-surfaces | 원기둥을 펼친 직선과 감은 나선, 구면의 대원, 위선은 아님 | 정적 |
| [ ] | immersions-and-embeddings | 잠김과 매장 | differential-topology-intro | 8자 꼴 잠김, 끝이 자신에게 다가가 상이 다양체가 아닌 단사 잠김, 매장을 나란히 | 정적 |
| [ ] | smooth-manifold-examples | 다양체인 것과 아닌 것 | differential-topology-intro | 만나는 두 직선, 뾰족한 곡선, 원뿔이 다양체가 아닌 까닭인 속도들 | 정적 |
| [ ] | mod-2-degree | 법 2 차수 | differential-topology-intro | 원에서 원으로의 사상의 그래프와 값마다의 역상의 개수 | 조작: 값을 움직이면 개수의 홀짝이 그대로이다 |
| [ ] | cauchy-theorem-on-annulus | 원환 영역의 코시 정리 | complex-analysis-2 | 두 원 사이를 부채꼴 조각으로 자른 경로와 지워지는 선분 | 정적 |
| [ ] | goursat-theorem | 구르사 정리 | complex-analysis | 삼각형을 네 조각으로 거듭 나눈 그림과 방향 화살표 | 정적 |
| [ ] | rouche-theorem | 루셰 정리 | complex-analysis-2 | f 의 상 곡선과 g 의 상 곡선, 줄에 묶인 개처럼 가까운 두 점 | 정적 |
| [ ] | cayley-transform | 케일리 변환 | complex-analysis-3 | 상반평면의 가로선·세로선이 원판에서 되는 원 | 정적 |
| [ ] | biholomorphic-maps-between-standard-regions | 기본 영역 사이의 쌍정칙 함수 | complex-analysis-3 | 반평면, 띠, 부채꼴, 원판, 사분면 사이의 사상 화살표와 모눈 | 정적 |
| [ ] | koebe-quarter-theorem | 쾨베의 1/4 정리 | complex-analysis-3 | 쾨베 함수가 원판을 옮긴 반직선 뺀 평면과 반지름 1/4 의 원 | 정적 |
| [ ] | dog-on-a-leash | 목줄 보조정리 | homotopy-and-fundamental-group | 나무 둘레를 도는 사람과 개의 두 경로, 줄의 길이 | 정적 |
| [ ] | fundamental-group-of-torus | 원환면의 기본군 | homotopy-and-fundamental-group | 정사각형에서 두 고리의 교환자가 오그라드는 단계 | 정적 |
| [ ] | lifting-correspondence | 들어올림 대응 | homotopy-and-fundamental-group | 원 위의 고리를 실수 직선으로 들어 올린 끝점 정수 | 정적 |
| [ ] | modular-group-is-a-free-product | 모듈러 군은 자유곱이다 | free-groups-and-covering-spaces | 상반평면의 타일 위에 놓인 가지가 3갈래인 나무 | 정적 |
| [ ] | ping-pong-lemma | 핑퐁 보조정리 | free-groups-and-covering-spaces | 두 부분집합을 번갈아 오가는 점, 평면의 두 원뿔 꼴 영역 | 정적 |
| [ ] | uniform-continuity | 고른 연속 | analysis-intro | 1/x 와 √x 에서 같은 ε 에 맞는 δ 의 너비가 자리마다 달라지는 그림 | 조작: 움직이는 것은 자리 |
| [ ] | limit-superior-and-inferior | 상극한과 하극한 | analysis-intro | 진동하는 수열의 점과 꼬리의 상한·하한의 계단 | 정적 |
| [ ] | fundamental-theorem-of-calculus-first-form | 미적분의 기본정리 (첫째 꼴) | riemann-integral | 넓이 함수와 얇은 띠 f(x)h, 아래에 F 의 그래프 | 조작: 움직이는 것은 오른쪽 끝 |
| [ ] | riemann-rearrangement-theorem | 리만 재배열 정리 | series-and-power-series | 조화 교대급수를 재배열해 1.5 로 가는 부분합의 오르내림 | 조작: 움직이는 것은 목표값 |
| [ ] | mixed-partials-not-symmetric-example | 혼합 편도함수가 다른 예 | multivariable-analysis | x³y/(x²+y²) 의 곡면과 두 축을 따라 본 편도함수의 기울기 | 정적 |
| [ ] | volume-under-linear-map | 선형사상이 바꾸는 부피 | multivariable-analysis-2 | 단위 정사각형이 평행사변형으로 가는 그림과 넓이(행렬식의 절댓값) | 정적 |
| [ ] | determinant | 행렬식 | linear-algebra-2 | 두 열벡터의 평행사변형과 부호, 세 벡터의 평행육면체 | 조작: 두 벡터를 끈다 |
| [ ] | least-squares-examples | 최소제곱의 예 | linear-algebra-3 | 네 점과 최소제곱 직선, 세로 오차 | 조작: 점을 끈다 |
| [ ] | su2-covers-so3 | SU(2) 는 SO(3) 의 피복 공간이다 | matrix-groups-and-lie-algebras | 한 바퀴와 두 바퀴 회전의 경로를 반지름 π 공에서 따라간 그림 | 정적 |
| [ ] | helly-theorem | 헬리의 정리 | convexity-and-linear-programming | 셋씩 만나는 볼록집합 넷의 공통점, 셋씩이 아니면 깨지는 예 | 정적 |
| [ ] | subgradient | 부분기울기 | convex-optimization-intro | 꺾인 점에서의 여러 받침선 | 조작: 움직이는 것은 기울기 |
| [ ] | lasso-and-ridge-regression | 리지와 라쏘 | convex-optimization-intro | 타원 등고선이 마름모의 꼭짓점과 원에 닿는 두 그림 | 정적 |
| [ ] | lagrange-multipliers-in-rn | 유한 차원의 라그랑주 승수 정리 | convex-optimization-intro | 제약 곡선과 등고선이 접하는 점, 두 기울기 벡터 | 정적 |
| [ ] | face-lattice-of-a-polytope | 면 순서격자 | convex-polytopes-and-lattice-points | 사각뿔과 그 면의 하세 도형 | 정적 |
| [ ] | cyclic-polytope | 순환 다포체 | convex-polytopes-and-lattice-points | 모멘트 곡선 위의 여섯 점과 3차원 순환 다포체 | 정적 |
| [ ] | reeve-tetrahedra | 리브의 사면체 | convex-polytopes-and-lattice-points | 밑면이 같고 꼭대기만 높아지는 사면체와 격자점 | 정적 |
| [ ] | ehrhart-macdonald-reciprocity | 에르하르트–맥도널드 상호 법칙 | convex-polytopes-and-lattice-points | 다각형의 2, 3 배에서 경계까지 센 점과 안쪽만 센 점 | 정적 |
| [ ] | reflexive-polytope | 반사 다포체와 히비의 정리 | convex-polytopes-and-lattice-points | 육각형과 그 극쌍대 다각형, 하나뿐인 내부 격자점 | 정적 |
| [ ] | brion-theorem | 브리옹의 정리 | convex-polytopes-and-lattice-points | 삼각형의 세 꼭짓점 원뿔이 겹치고 지워지는 그림 | 정적 |
| [ ] | regular-triangulation-of-a-polytope | 무게로 만드는 단체 분할 | convex-polytopes-and-lattice-points | 점을 높이로 올린 아래쪽 껍질을 내려 얻는 분할 | 조작: 높이를 바꾸면 분할이 바뀐다 |
| [ ] | dihedral-reflection-root-systems | 계수가 2 인 반사 근계 | coxeter-groups | m = 3, 4, 5 의 거울 직선과 근, 이웃한 단순근의 각 | 정적 |
| [ ] | infinite-coxeter-group-examples | 무한한 콕세터 군의 예 | coxeter-groups | 평면을 채우는 세 삼각형 타일(3,3,3), (2,4,4), (2,3,6) | 정적 |
| [ ] | bruhat-order | 브루하트 순서 | coxeter-groups | S₃ 의 브루하트 순서의 하세 도형과 약한 순서의 견줌 | 정적 |
| [ ] | base-of-a-root-system | 근계의 밑 | lie-algebras-and-root-systems | A₂ 와 B₂ 에서 초평면 한쪽의 양근과 단순근 | 조작: 방향을 돌리면 단순근이 바뀐다 |
| [ ] | weyl-group-acts-simply-transitively | 바일 군의 길이와 단순 추이성 | lie-algebras-and-root-systems | G₂ 의 바일 방 열둘과 원소의 대응 | 정적 |
| [ ] | lattice-packing-density | 격자 채우기와 채우기 밀도 | geometry-of-numbers-intro | 정사각 격자와 육각 격자의 원 채우기, 기본 평행사변형 | 정적 |
| [ ] | blichfeldt-principle | 블리히펠트 원리 | number-fields | 넓이가 1 보다 큰 도형을 칸마다 잘라 한 칸에 겹친 그림 | 정적 |
| [ ] | ideals-of-quadratic-integer-ring-are-lattices | 아이디얼의 ℤ-기저 | quadratic-number-fields | ℤ[√−5] 와 그 아이디얼 (2, 1+√−5) 의 점, 주 아이디얼과 다른 꼴 | 정적 |
| [ ] | norm-euclidean-quadratic-rings | 노름 유클리드인 이차 정수환 | quadratic-number-fields | 격자점마다 반지름 1 인 원판이 평면을 덮는 d 와 덮지 못하는 −5 | 정적 |
| [ ] | crystallographic-restriction | 결정학적 제한 | symmetry-of-plane-and-space | 짧은 격자벡터를 5 회전하면 더 짧은 벡터가 생기는 그림 | 정적 |
| [ ] | classification-of-space-isometries | 공간의 강체 운동의 분류 | symmetry-of-plane-and-space | 나사 운동, 회전 반사, 미끄럼 반사의 그림 | 정적 |
| [ ] | elementary-collapse | 기본 붕괴와 호몰로지 | simplicial-homology | 복합체를 자유 면부터 접어 한 점이나 원으로 줄이는 단계 | 정적 |
| [ ] | complex-with-prescribed-first-homology | 1번째 호몰로지가 R/kR인 복합체 | simplicial-homology | k = 3 인 뿔과 감는 띠를 펼친 삼각형 분할 | 정적 |
| [ ] | tangent-vector-fields-on-spheres | 구면 위의 접벡터장 | simplicial-homology-2 | 원 위의 접벡터장과 구면의 빗질에서 남는 소용돌이 | 정적 |
| [ ] | circle-from-interval | 닫힌구간의 두 끝을 붙인 원 | topology-2 | 구간의 두 끝을 붙여 원을 만드는 단계 | 정적 |
| [ ] | metric-space-examples | 거리공간의 예 | topology-intro | 세 거리의 단위공(원, 마름모, 정사각형) | 정적 |
| [ ] | kauffman-bracket | 카우프만 괄호 | knot-theory-intro | 호프 연환의 풀기 나무와 잎마다의 식 | 정적 |
| [ ] | branching-rule-for-symmetric-groups | 대칭군의 분기 규칙 | representation-theory-of-symmetric-groups | 영 그래프의 다섯째 줄까지 | 정적 |
| [ ] | murnaghan-nakayama-rule | 무르나간–나카야마 규칙 | representation-theory-of-symmetric-groups | 테두리 훅을 떼어 내는 단계와 높이의 부호 | 정적 |
| [ ] | self-conjugate-partition-counts | 자기켤레 분할의 개수 | partitions-and-q-series | 대각선 훅을 펴서 서로 다른 홀수 부분을 얻는 그림 | 정적 |
| [ ] | fano-matroid | 파노 매트로이드 | posets-and-matroids | 점 일곱과 직선 일곱(하나는 원) | 정적 |
| [ ] | birkhoff-representation-theorem | 비르코프의 표현 정리 | posets-and-matroids | 순서집합과 하방집합의 격자를 나란히 | 정적 |
| [ ] | tropical-polynomial-in-one-variable | 한 변수 열대 다항식과 열대 근 | tropical-geometry-intro | 직선들의 아래 껍질과 꺾이는 점인 근 | 조작: 움직이는 것은 계수 |
| [ ] | balancing-condition | 균형 조건 | tropical-geometry-intro | 꼭짓점에서 나가는 원시벡터와 무게의 합이 0 | 정적 |
| [ ] | stable-intersection | 조금 옮긴 두 곡선의 교점 | tropical-geometry-intro | 겹친 두 곡선을 조금 밀었다 돌아올 때의 교점 | 조작: 움직이는 것은 미는 방향 |
| [ ] | tropically-convex-set | 열대 볼록집합과 열대 선분 | tropical-geometry-intro | 열대 선분의 꼴과 열대 삼각형 | 정적 |
| [ ] | ultrametrics-and-rooted-trees | 초거리와 뿌리에서 같은 거리에 있는 나무 | tropical-geometry-intro | 높이가 같은 잎을 가진 나무와 거리 표 | 정적 |
| [ ] | dhar-burning-algorithm | 다르의 불태우기 | tropical-geometry-intro | 불이 그래프를 태우는 단계와 막히는 집합 | 정적 |
| [ ] | linear-equivalence-of-chip-configurations | 칩 배치의 동치와 야코비 군 | tropical-geometry-intro | 한 꼭짓점을 발사하는 전후의 칩 수 | 조작: 꼭짓점을 눌러 발사한다 |
| [ ] | counting-closed-contours | 닫힌 윤곽의 개수 | statistical-mechanics-intro | 원점을 둘러싼 등고선과 반직선과 만나는 변 | 정적 |
| [ ] | curie-weiss-free-energy | 퀴리–바이스 모형의 압력 | statistical-mechanics-intro | 온도 셋의 자유에너지 곡선과 최저점 | 조작: 움직이는 것은 β 와 외부장 |
| [ ] | leftmost-open-crossing | 가장 왼쪽의 열린 건너기 | statistical-mechanics-intro | 직사각형의 열린 경로들과 가장 왼쪽 것, 드러난 쪽 | 정적 |
| [ ] | crossing-long-rectangles | 긴 직사각형을 건너는 확률 | statistical-mechanics-intro | 정사각형의 건너기를 거울에 비추고 이어 긴 쪽으로 건너는 그림 | 정적 |
| [ ] | wilson-algorithm | 윌슨 알고리즘 | random-walks-and-electric-networks | 고리를 지우며 걸어 나무를 만드는 단계 | 조작: 움직이는 것은 한 걸음씩 |
| [ ] | polya-theorem | 폴리아 정리 | random-walks-and-electric-networks | 2차원 걸음의 자취 둘과 1·2·3차원의 되돌아올 확률의 부분합 | 정적 |
| [ ] | arcsine-law | 단순 걷기의 아크사인 법칙 | random-walks-and-electric-networks | 아크사인 밀도와 걸음 1000 개의 양수 시간 비율의 막대그래프 | 정적 |
| [ ] | law-of-large-numbers-for-bernoulli-trials | 베르누이 시행의 큰 수의 법칙 | discrete-probability | 동전 던지기 비율의 경로 열 개와 좁아지는 띠 | 정적 |
| [ ] | asymptotic-confidence-interval | 평균의 근사 신뢰구간 | central-limit-theorem | 표본 50 벌의 신뢰구간과 빗나간 구간의 색 | 정적 |
| [ ] | galton-watson-process | 갈톤–왓슨 분기과정 | stochastic-processes-intro | 자손 나무 두 그루(끊긴 것, 이어진 것) | 정적 |
| [ ] | extinction-probability | 멸종 확률 | stochastic-processes-intro | 생성함수와 대각선의 교점, 평균이 1 이하일 때와 클 때 | 조작: 움직이는 것은 평균 |
| [ ] | polya-urn | 폴리아 항아리 | stochastic-processes-intro | 흰 공의 비율 경로 열다섯 개가 서로 다른 값으로 모임 | 정적 |
| [ ] | conjugate-gradient-method | 켤레기울기 방법 | numerical-analysis-intro | 타원 등고선에서 경사하강의 지그재그와 켤레기울기의 두 걸음 | 정적 |
| [ ] | laplacian-eigenvalues-on-a-square | 정사각형 위의 라플라시안의 고윳값 | partial-differential-equations | 정사각형 막의 떨림 모양 (1,1), (1,2), (2,2) 와 마디선 | 정적 |
| [ ] | completed-zeta-on-the-critical-line | 임계선 위의 완비 제타 함수 | fourier-transform-and-zeta | 임계선 위의 실수값 함수의 그래프와 처음 세 영점 | 정적 |
| [ ] | prime-number-theorem | 소수 정리 | prime-number-theorem | π(x), x/ln x, Li(x) 의 그래프와 비 | 조작: 움직이는 것은 x 의 범위 |
| [ ] | conjugate-point | 켤레점 | calculus-of-variations-intro | 한 점에서 나간 극값곡선(사인곡선)의 다발이 π 에서 다시 한 점에 모이는 그림 | 정적 |
| [ ] | field-of-extremals | 극값곡선의 장 | calculus-of-variations-intro | 영역을 겹치지 않게 채운 극값곡선의 족과 포락선 | 정적 |
| [ ] | legendre-transform | 르장드르 변환 | calculus-of-variations-intro | 볼록함수의 그래프와 기울기가 p 인 직선 사이의 가장 큰 간격 | 조작: 움직이는 것은 p |
| [ ] | free-symmetric-top | 자유로운 대칭 팽이 | classical-mechanics-intro | 각운동량, 각속도, 대칭축의 세 원뿔 | 정적 |
| [ ] | stability-of-principal-rotations | 주축 회전의 안정 | classical-mechanics-intro | 에너지 타원면과 각운동량 구면의 교선 | 정적 |
| [ ] | conditionally-periodic-motion | 원환면 위의 조건부 주기 운동 | classical-mechanics-intro | 원환면을 펼친 정사각형 위의 기울기 유리수와 무리수의 직선 | 정적 |
| [ ] | heavy-symmetric-top | 무거운 대칭 팽이 | classical-mechanics-intro | 축의 끝이 그리는 곡선 세 종류(물결, 고리, 뾰족) | 정적 |
| [ ] | time-optimal-double-integrator | 이중 적분기의 시간최적 제어 | control-theory-intro | 위상 평면의 전환 곡선과 한 번 전환하는 경로 | 조작: 움직이는 것은 출발점 |
| [ ] | nyquist-criterion | 나이퀴스트 판정 | control-theory-intro | 전달함수의 나이퀴스트 곡선과 점 −1 | 정적 |
| [ ] | green-theorem-for-finitely-many-regions | 유한 개의 단순 영역과 그린 정리 | vector-calculus | 이웃한 조각의 공통 변이 지워지고 바깥만 남는 화살표 | 정적 |
| [ ] | classical-stokes-theorem | 고전적 스토크스 정리 | differential-forms-and-stokes | 테두리가 같은 반구와 원판, 법벡터와 도는 방향 | 정적 |
| [ ] | pumping-lemma-for-context-free-languages | 문맥자유언어의 펌핑 보조정리 | automata-and-formal-languages | 같은 변수가 되풀이되는 나무에서 가운데를 떼고 더하는 그림 | 정적 |
| [ ] | kripke-model | 크립키 모형 | lambda-calculus-and-types-intro | 배중률과 이중부정 제거를 깨는 세계 두세 개의 모형 | 정적 |
| [ ] | cantor-bernstein-theorem | 칸토어–베른슈타인 정리 | set-theory-size-order-choice | 두 집합을 오가는 사슬 세 종류와 짝짓는 규칙 | 정적 |
| [ ] | balls-in-ultrametric-space | 초거리 공간의 공 | p-adic-numbers | 3진 정수의 공이 겹겹이 든 원 그림, 만나면 포함됨 | 정적 |
| [ ] | convergents-alternate | 수렴분수의 교대 | number-theory-3 | 수렴분수가 좌우에서 다가가는 확대한 수직선 | 정적 |
| [ ] | convergents-are-best-approximations | 수렴분수와 최선 근사 | number-theory-3 | 기울기 α 인 직선과 가까운 격자점의 돛 모양 | 조작: 움직이는 것은 α |
| [ ] | grover-search-success-probability | 그로버 알고리즘 | quantum-information-intro | 두 벡터가 정하는 평면에서 반사 둘로 도는 각 | 조작: 움직이는 것은 횟수 |
| [ ] | chsh-game-quantum-strategy | CHSH 놀이의 양자 전략 | quantum-information-intro | 두 사람의 관측 방향 넷과 π/8 간격 | 정적 |
| [ ] | pollard-rho-method | 폴라드의 ρ 방법 | primality-and-factoring | 그리스 문자 꼴의 궤도와 만나는 자리 | 정적 |
| [ ] | upward-closed-sets-of-exponents | 위로 닫힌 지수 집합과 단항식 아이디얼 | groebner-bases | 지수 격자의 계단과 최소 생성점 | 정적 |
| [ ] | pairing-of-natural-numbers | ℕ × ℕ 과 ℕ 의 전단사 | lebesgue-integration | 격자를 대각선으로 세는 길 | 정적 |
| [ ] | gauss-transformation | 가우스 변환 | ergodic-theory-intro | 1/x 의 소수 부분의 그래프 가지들과 불변 밀도 | 정적 |
| [ ] | maximal-solution-examples | 최대 해의 예 | ordinary-differential-equations | ln 2 에서 −∞ 로 내려가는 로지스틱 방정식의 해와 정의역의 경계에 닿는 √(1+t) | 정적 |
| [ ] | computation-tableau | 계산표와 국소 규칙 | computational-complexity-intro | 시각과 칸의 표에서 위의 세 칸이 아래 칸을 정하는 창 | 정적 |
| [ ] | neyman-pearson-lemma | 네이만–피어슨 보조정리 | mathematical-statistics-intro | 두 밀도와 기각역, 두 가지 오류의 넓이 | 조작: 움직이는 것은 기준값 |
| [ ] | vortex-vector-field | 회오리 벡터장 | vector-calculus | 원점 둘레를 도는 벡터장과 크기 1/r | 정적 |

## C. 있으면 좋다 (100개)

| 완료 | id | 제목 | 강의 | 그릴 것 | 정적/조작 |
|---|---|---|---|---|---|
| [ ] | barycentric-coordinates-of-a-triangle | 삼각형의 무게중심좌표 | euclidean-geometry | 삼각형 안팎의 점과 작은 세 삼각형의 부호 있는 넓이, 부호로 나뉜 일곱 구역 | 정적 |
| [ ] | moebius-transformation | 뫼비우스 변환 | complex-analysis-3 | 모눈과 원의 상, 고정점 둘레의 흐름 | 조작: 회전과 확대의 크기를 바꾼다 |
| [ ] | cayley-graph | 케일리 그래프 | spectral-graph-theory | ℤ₆, D₄ 의 케일리 그래프와 생성원의 색 | 정적 |
| [ ] | area-theorem | 면적 정리 | complex-analysis-3 | 고리의 상이 둘러싼 타원 모양의 빈 곳 | 정적 |
| [ ] | small-ramsey-numbers | 작은 램지 수 | ramsey-and-probabilistic-method | R(3,3), R(3,4), R(3,5), R(4,4) 의 하한을 주는 꼭짓점 5, 8, 13, 17 개의 회전 대칭 그래프 넷 | 정적 |
| [ ] | euclidean-algorithm | 유클리드 호제법 | number-theory-intro | 직사각형을 정사각형으로 잘라 가는 그림 | 조작: 움직이는 것은 두 변의 길이 |
| [ ] | lines-of-curvature-and-asymptotic-directions | 곡률선과 점근 방향 | differential-geometry-of-surfaces | 원환면이나 안장면 위의 곡률선과 점근 방향 | 정적 |
| [ ] | subgroups-of-dihedral-group | 이면체군의 부분군 | group-theory-2 | D₄ 의 부분군의 하세 도형과 대응하는 축 | 정적 |
| [ ] | fundamental-theorem-of-galois-theory | 갈루아 이론의 기본정리 | polynomials-fields-and-galois | X⁴ − 2 나 (√2, √3) 의 부분체와 부분군의 뒤집힌 격자 | 정적 |
| [ ] | counting-colorings-by-orbits | 대칭을 빼고 색칠 세기 | group-theory-3 | 정사각형 꼭짓점의 두 색 칠하기 열여섯과 여섯 궤도 | 정적 |
| [ ] | holes-of-d-lattices | 근 격자 𝔏(Dₙ) 의 빈 곳 | geometry-of-numbers-intro | 면심 입방 격자의 팔면체 빈 곳과 사면체 빈 곳 | 정적 |
| [ ] | cubic-surface-examples | 삼차곡면의 예 | algebraic-varieties-intro | 클렙슈 곡면의 실수 부분과 그 위의 스물일곱 직선 | 정적 |
| [ ] | isoperimetric-inequality | 등주 부등식 | differential-geometry-of-curves | 둘레가 같은 원, 정사각형, 정삼각형, 긴 직사각형의 넓이 | 정적 |
| [ ] | collapsing-a-subset | 한 집합을 한 점으로 모은 몫공간 | topology-2 | 원판의 둘레를 한 점으로 줄여 구면이 되는 단계 | 정적 |
| [ ] | klein-bottle-complex | 클라인 병 모양 복합체 | simplicial-homology | 변을 붙인 정사각형의 삼각형 분할과 꼭짓점 이름 | 정적 |
| [ ] | markov-moves-give-equivalence | 켤레와 안정화는 동치를 준다 | knot-theory-intro | 켤레와 가닥 더하기를 닫힌 땋임에서 본 그림 | 정적 |
| [ ] | span-of-alternating-diagrams | 교대 다이어그램의 괄호의 폭 | knot-theory-intro | 교대 다이어그램에서 모두 A, 모두 B 로 푼 상태의 원이 면의 경계가 되는 그림 | 정적 |
| [ ] | spectral-partitioning | 고유함수로 나누기 | spectral-graph-theory | 병목이 있는 그래프를 둘째 고유함수의 부호로 칠함 | 정적 |
| [ ] | eigenvalue-and-eigenvector | 고윳값과 고유벡터 | linear-algebra | 벡터와 그 상이 한 직선에 놓이는 방향 | 조작: 벡터를 돌린다 |
| [ ] | separable-equation-examples | 변수분리형 방정식의 예 | ordinary-differential-equations | y′ = 2xy² 와 y′ = 1 − y² 의 방향장과 해곡선, 유한한 시각에 끝나는 해 | 조작: 초깃값을 바꾼다 |
| [ ] | toggle-on-diagonals | 대각선의 토글 | partitions-and-q-series | 칸 하나를 더하며 대각선 하나가 바뀌는 전후 | 정적 |
| [ ] | maslov-dequantization | 로그로 본 열대 덧셈 | tropical-geometry-intro | h 가 줄 때 로그합이 최댓값의 꺾은선으로 가는 그래프 | 조작: 움직이는 것은 h |
| [ ] | hydra-theorem | 히드라 정리 | set-theory-2 | 머리를 자르고 줄기가 돋는 한 걸음의 전후 | 조작: 머리를 눌러 자른다 |
| [ ] | central-path | 중심 경로 | convex-optimization-intro | 다각형 영역 안의 중심 경로와 장벽함수의 등고선 | 정적 |
| [ ] | explicit-scheme-for-the-heat-equation | 열방정식의 양함수 차분법 | numerical-analysis-intro | 걸음 비 0.4 와 0.6 에서 매끄러운 해와 진동 | 정적 |
| [ ] | extended-gamma-function | 감마함수의 연장과 극 | fourier-transform-and-zeta | 음수까지 넓힌 감마함수의 그래프와 극 | 정적 |
| [ ] | sum-of-first-odd-numbers | 홀수인 자연수 처음 n개의 합은 n²이다 | language-of-math | 정사각형을 ㄱ자 띠로 나눈 그림 | 정적 |
| [ ] | mixing-map | 섞임 보측변환 | ergodic-theory-intro | 2배·제빵사 꼴 사상이 집합을 퍼뜨리는 단계 | 정적 |
| [ ] | gauss-sum | 가우스 합 | number-theory-2 | 법 7, 11 의 단위근을 차례로 더한 꺾은선 | 정적 |
| [ ] | successive-minima | 연속 최소 | geometry-of-numbers-intro | 볼록체를 키우며 처음 닿는 격자점, 둘째로 닿는 독립인 점 | 조작: 움직이는 것은 배수 |
| [ ] | menelaus-theorem | 메넬라오스 정리 | euclidean-geometry | 세 변의 직선을 지나는 가로선과 부호 있는 비 | 정적 |
| [ ] | angle-bisector-theorem | 각의 이등분선 | euclidean-geometry | 안팎의 이등분선이 맞은변을 나누는 두 점 | 정적 |
| [ ] | constructible-numbers-form-a-field | 작도할 수 있는 점은 체를 이룬다 | field-theory-2 | 길이의 곱, 나눗셈, 제곱근을 작도하는 그림 셋 | 정적 |
| [ ] | expanding-tent-and-cantor-set | 텐트 사상과 칸토어의 삼분 집합 | dynamical-systems-intro | 텐트가 1 을 넘는 구간을 차례로 지우고 남는 집합 | 정적 |
| [ ] | edge-coloring-of-complete-graphs | 완전그래프의 변 채색수 | graph-theory-2 | K₆ 의 변을 정다각형을 돌려 다섯 색으로 칠하기 | 조작: 돌리면 색 하나씩 나온다 |
| [ ] | euler-circuit-theorem | 오일러 회로 정리 | combinatorics-and-graphs | 쾨니히스베르크 다리의 그래프와 한붓그리기가 되는 그래프의 회로 순서 | 정적 |
| [ ] | bipartite-iff-no-odd-cycle | 홀수 사이클과 이분 그래프 | combinatorics-and-graphs | 거리의 홀짝으로 두 색을 칠한 그래프와 홀수 사이클 | 정적 |
| [ ] | cospectral-graphs | 스펙트럼이 같은 그래프 | spectral-graph-theory | 4×4 룩 그래프와 고윳값이 같은 다른 케일리 그래프를 나란히, 공통 이웃 두 점의 이어짐 차이 | 정적 |
| [ ] | five-points-and-convex-quadrilateral | 다섯 점과 볼록 사각형 | ramsey-and-probabilistic-method | 볼록 껍질이 오각형, 사각형, 삼각형인 세 경우 | 정적 |
| [ ] | combinatorial-line | 조합적 직선 | ramsey-and-probabilistic-method | 세 글자, 차원 2 와 3 의 칸에서 조합 직선과 아닌 직선 | 정적 |
| [ ] | bezout-theorem-examples | 베주 정리의 예 | plane-algebraic-curves | 두 점에서만 만나는 두 원, 네 점에서 만나는 두 타원, 여섯 점에서 만나는 이차·삼차곡선 | 정적 |
| [ ] | congruent-number | 합동수 | elliptic-curves-intro | 넓이 5, 6 인 유리수 변 직각삼각형과 대응하는 곡선 위의 점 | 정적 |
| [ ] | secant-map-of-periodic-curve | 주기 곡선의 할선 사상 | differential-geometry-of-curves | 삼각형 영역의 세 변에 대응하는 현의 방향 | 정적 |
| [ ] | normal-and-geodesic-curvature | 법곡률과 측지 곡률 | differential-geometry-of-surfaces | 구면의 작은 원에서 가속도를 법선 방향과 접선 방향으로 나눈 벡터 | 정적 |
| [ ] | local-gauss-bonnet-for-coordinate-rectangles | 좌표 직사각형의 가우스–보네 공식 | differential-geometry-of-surfaces | 구면의 좌표 직사각형과 네 변의 측지 곡률 | 정적 |
| [ ] | integrals-over-semicircle-contours | 반원 경로 위의 적분 | complex-analysis-2 | 실수축의 선분과 반원, 둘러싼 극점 | 정적 |
| [ ] | coverings-of-circle-and-torus | 원의 피복과 회전군의 피복 | free-groups-and-covering-spaces | 원을 세 번 감는 피복과 원환면의 2겹 피복의 직사각형 | 정적 |
| [ ] | alternating-series-test | 교대급수 판정법 | analysis-intro | 부분합이 좌우로 좁혀 드는 수직선 | 정적 |
| [ ] | projection-onto-a-closed-convex-set | 닫힌 볼록집합으로의 사영 | convexity-and-linear-programming | 집합 밖의 점 셋과 가장 가까운 점, 직각이나 둔각 | 정적 |
| [ ] | minimax-theorem-for-matrix-games | 행렬 게임의 최소최대 정리 | convexity-and-linear-programming | 2×n 게임에서 혼합 비율에 따른 이득 직선들의 아래 껍질 | 정적 |
| [ ] | proximal-operator | 근접 사상 | convex-optimization-intro | 절댓값 함수의 문턱 줄이기 그래프와 모로 포락선 | 정적 |
| [ ] | gale-evenness-condition | 게일의 짝수 조건 | convex-polytopes-and-lattice-points | 번호를 늘어놓은 줄에서 짝수 덩이의 그림, 되는 것과 안 되는 것 | 정적 |
| [ ] | h-vector-of-a-simple-polytope | 단순 다포체의 h-벡터 | convex-polytopes-and-lattice-points | 정육면체의 모서리에 방향을 준 그림과 꼭짓점마다 들어오는 수 | 정적 |
| [ ] | coin-problem-for-two-numbers | 두 동전의 거스름돈 문제 | convex-polytopes-and-lattice-points | 두 동전으로 낼 수 있는 값과 없는 값을 직사각형 표에 칠함 | 정적 |
| [ ] | sl2-weight-vectors | sl₂(ℂ)의 표현과 H의 고유벡터 | matrix-groups-and-lie-algebras | 무게를 늘어놓은 줄과 X, Y 로 오르내리는 화살표 | 정적 |
| [ ] | nearest-plane-algorithm | 가까운 평면 알고리즘 | geometry-of-numbers-intro | 목표 점과 평행한 격자 직선, 고른 점과 실제로 가장 가까운 점 | 정적 |
| [ ] | logarithmic-embedding | 가역원의 로그 매장 | number-fields | ℤ[√2] 나 실삼차체의 가역원의 로그가 직선·평면에 놓인 격자 | 정적 |
| [ ] | flags-of-a-regular-polyhedron | 정다면체의 깃발과 회전군 | symmetry-of-plane-and-space | 정육면체의 깃발을 작은 삼각형으로 칠함 | 정적 |
| [ ] | mayer-vietoris-sequence | 마이어–비토리스 완전열 | simplicial-homology | 원과 구면을 두 조각으로 나눠 겹친 그림 | 정적 |
| [ ] | q-binomial-coefficient | q-이항계수 | partitions-and-q-series | 2×3 직사각형 안의 분할 열 개와 넓이 | 정적 |
| [ ] | odd-and-distinct-parts | 홀수 항의 분할과 서로 다른 항의 분할 | partitions-and-q-series | 같은 부분을 합치고 나누는 대응을 8 의 분할로 | 정적 |
| [ ] | kruskal-algorithm | 크러스컬의 알고리즘 | posets-and-matroids | 무게 있는 그래프에서 변을 고르는 차례 | 정적 |
| [ ] | tropicalization-of-a-polynomial | 다항식의 열대화 | tropical-geometry-intro | 뉴턴 다각형의 아래 껍질과 기울기로 읽는 근의 값매김 | 정적 |
| [ ] | reflection-functor-examples | 반사 함자로 표현 만들기 | quiver-representations-intro | D₄ 의 차원벡터를 싱크마다 반사해 단순표현까지 내려오는 단계 | 정적 |
| [ ] | lee-yang-circle-theorem | 리–양 원 정리 | statistical-mechanics-intro | 작은 그래프의 분배다항식의 영점이 단위원 위에 놓인 그림 | 정적 |
| [ ] | effective-resistance-examples | 유효저항의 계산 예 | random-walks-and-electric-networks | 정육면체, 다리 회로망, 사다리와 전압 값 | 정적 |
| [ ] | binomial-distribution | 베르누이 분포와 이항분포 | discrete-probability | n = 20, p = 0.2, 0.5, 0.8 의 막대그래프 | 조작: 움직이는 것은 n, p |
| [ ] | bayes-theorem | 베이즈 정리 | discrete-probability | 드문 병의 검사에서 사람 1000 명을 넓이로 나눈 그림 | 조작: 움직이는 것은 발병률과 오류율 |
| [ ] | standard-normal-density | 표준정규 밀도함수 | stirling-and-de-moivre-laplace | 종 모양과 1, 2, 3 배 표준편차 안의 넓이 | 정적 |
| [ ] | upcrossing-inequality | 상향 교차 부등식 | stochastic-processes-intro | 경로가 a 아래에서 b 위로 올라간 구간들 | 정적 |
| [ ] | renewal-counts-and-inspection-paradox | 갱신 횟수와 검사 역설 | stochastic-processes-intro | 길이가 다른 간격에 무작위 시각을 찍어 긴 간격이 더 자주 걸리는 그림 | 정적 |
| [ ] | huffman-coding | 허프만 부호 | information-theory-intro | 글자 여섯의 나무를 합쳐 만드는 단계 | 정적 |
| [ ] | alternation-theorem | 교대 정리 | numerical-analysis-intro | 오차가 같은 크기로 번갈아 닿는 그래프 | 정적 |
| [ ] | gauss-quadrature | 가우스 구적 | numerical-analysis-intro | 르장드르 다항식의 근과 무게를 세로 막대로 | 정적 |
| [ ] | condition-number | 행렬의 조건수 | numerical-analysis-intro | 거의 나란한 두 직선의 교점이 오른쪽 변의 작은 변화에 크게 움직임 | 조작: 움직이는 것은 두 직선의 각 |
| [ ] | heat-kernel | 열핵 | partial-differential-equations | t = 0.05, 0.2, 1 의 종 모양 | 조작: 움직이는 것은 시각 |
| [ ] | poisson-kernel | 원판의 푸아송 핵 | partial-differential-equations | r = 0.3, 0.6, 0.9 의 그래프와 평균이 1 | 조작: 움직이는 것은 r |
| [ ] | fourier-transform-examples | 푸리에 변환의 예 | fourier-transform-and-zeta | 쌍곡·가우스·지수 함수와 그 변환을 나란히, 좁으면 넓어짐 | 조작: 움직이는 것은 너비 t |
| [ ] | periodization | 함수의 주기화 | fourier-transform-and-zeta | 봉우리를 정수만큼 옮겨 더해 주기함수가 되는 그림 | 정적 |
| [ ] | newman-contour | 뉴먼의 경로 | prime-number-theorem | 큰 반원과 왼쪽으로 조금 나간 선분으로 된 경로 | 정적 |
| [ ] | divisor-summatory-function | 약수의 개수의 합 | analytic-number-theory-intro | 쌍곡선 xy = n 아래의 격자점과 대칭으로 센 정사각형 | 정적 |
| [ ] | functionals-without-a-minimum | 최소가 없는 범함수 | calculus-of-variations-intro | 하한으로 다가가는 톱니와 한 점에 몰리는 기울기의 그래프 | 정적 |
| [ ] | erdmann-corner-conditions | 바이어슈트라스–에르트만 꺾인 점 조건 | calculus-of-variations-intro | 꺾인 점에서 두 기울기에 함께 접하는 직선 | 정적 |
| [ ] | commutator-of-flows | 흐름의 교환자 | control-theory-intro | 네 번 따라가고 벌어진 t² 크기의 틈 | 정적 |
| [ ] | flux-of-the-inverse-square-field | 역제곱 벡터장의 유량 | differential-forms-and-stokes | 원점을 둘러싼 면과 둘러싸지 않은 면을 지나는 화살표 | 정적 |
| [ ] | pumping-lemma-for-regular-languages | 정규언어의 펌핑 보조정리 | automata-and-formal-languages | 상태가 되풀이되는 고리를 돌리는 길 | 정적 |
| [ ] | derivation-tree | 유도 나무 | automata-and-formal-languages | 괄호 단어의 유도 나무와 같은 단어의 다른 나무 | 정적 |
| [ ] | winning-and-losing-positions | 이기는 위치와 지는 위치 | game-theory-intro | 돌 두 더미의 위치를 격자에 칠한 이기는 자리와 지는 자리 | 정적 |
| [ ] | nash-bargaining-solution | 내시 협상 해 | game-theory-intro | 실현 가능 집합과 곱이 일정한 쌍곡선이 닿는 점 | 정적 |
| [ ] | coalitional-game-core | 협조 게임과 코어 | game-theory-intro | 세 사람 게임의 분배 삼각형과 핵 | 조작: 움직이는 것은 연합의 값 |
| [ ] | shamir-secret-sharing | 샤미르의 비밀 나누기 | cryptography-intro | 점 셋을 지나는 이차곡선과 점 둘로는 정해지지 않는 절편 | 정적 |
| [ ] | green-function-of-a-dirichlet-problem | 디리클레 경계값 문제의 그린 함수 | hilbert-spaces-intro | 점 s 셋에서의 삼각형 모양 그래프 | 조작: 움직이는 것은 s |
| [ ] | nth-roots-of-complex-numbers | 복소수의 n제곱근 | complex-numbers | 복소수 하나와 다섯제곱근 다섯 개 | 조작: 복소수를 끌면 근이 함께 돈다 |
| [ ] | three-coloring-is-np-complete | 3-색칠 문제 | computational-complexity-intro | 변수와 절에 대응하는 그래프 조각 | 정적 |
| [ ] | limit-theorem-for-regular-chains | 정칙 연쇄의 극한 정리 | markov-chains | 세 상태의 분포를 삼각형 안의 점으로 그려 고정 벡터로 모이는 궤적 | 조작: 출발 분포를 바꾼다 |
| [ ] | conjugate-priors | 사후분포와 켤레 사전밀도 | mathematical-statistics-intro | 동전 자료가 쌓일 때 베타 분포가 좁아지는 모습 | 조작: 움직이는 것은 앞면과 뒷면의 수 |
| [ ] | orthogonal-latin-squares | 직교하는 라틴 방진과 직교 배열 | block-designs-and-finite-geometry | 3차와 4차의 직교하는 짝을 색과 글자로 겹침 | 정적 |
| [ ] | finite-affine-plane | 유한 아핀평면 | block-designs-and-finite-geometry | 위수 3 의 점 아홉과 평행류 넷의 색 | 정적 |
| [ ] | binary-hamming-code-examples | 해밍 부호의 예 | coding-theory | 세 원 그림의 일곱 자리와 검사 셋 | 정적 |
| [ ] | principal-axes-theorem | 이차형식의 직교 대각화 | linear-algebra-3 | 기울어진 타원과 쌍곡선, 고유벡터 방향의 축 | 정적 |

## 강의별 개수

이 표에서 스크립트로 세었다. 괄호 안은 A/B/C 의 개수이다.

- abstract-algebra (추상대수): 0. 정의와 기본 성질이 주이고, 그릴 만한 대칭군과 부분군의 그림은 군론 2 에 둔다.
- additive-combinatorics-intro (덧셈 조합론): 0. 개수의 부등식이 주이다.
- algebraic-varieties-intro (대수기하 입문): 1 (0/0/1)
- analysis-intro (해석학 입문): 3 (0/2/1)
- analytic-number-theory-intro (해석적 정수론 입문): 1 (0/0/1)
- automata-and-formal-languages (오토마타와 형식언어): 4 (0/2/2)
- block-designs-and-finite-geometry (블록 설계와 유한기하): 2 (0/0/2)
- calculus-of-variations-intro (변분법 입문): 7 (2/3/2)
- category-theory-intro (범주론 입문): 0. 필요한 가환 그림은 본문의 식으로 적힌다.
- central-limit-theorem (중심극한정리): 2 (0/2/0)
- classical-mechanics-intro (고전역학의 수학): 7 (1/6/0)
- coding-theory (부호 이론): 1 (0/0/1)
- combinatorics-and-graphs (조합론과 그래프 이론): 2 (0/0/2)
- commutative-algebra-intro (가환대수 입문): 0. 아이디얼과 가군의 논증이고 그릴 도형이 없다.
- complex-analysis (복소해석): 2 (0/2/0)
- complex-analysis-2 (복소해석 2): 5 (0/4/1)
- complex-analysis-3 (복소해석 3: 등각사상과 리만 사상 정리): 7 (2/3/2)
- complex-linear-algebra (복소 선형대수): 0. 선형대수의 그림과 겹치고 복소 차원은 그리기 어렵다.
- complex-numbers (복소수): 2 (0/1/1)
- computability-2 (계산 가능성 2: 환원, 산술 위계, 제2 불완전성 정리): 0. 환원과 위계의 논증이다.
- computability-and-incompleteness (계산 가능성과 불완전성 정리): 0. 부호와 증명 가능성의 논증이다.
- computational-complexity-intro (계산 복잡도 입문): 2 (0/1/1)
- control-theory-intro (제어 이론 입문): 3 (0/2/1)
- convex-optimization-intro (볼록 최적화 입문): 7 (0/5/2)
- convex-polytopes-and-lattice-points (볼록다포체와 격자점 세기): 13 (1/9/3)
- convexity-and-linear-programming (볼록집합과 선형계획법): 5 (1/2/2)
- coxeter-groups (반사군과 콕세터 군): 3 (0/3/0)
- cryptography-intro (암호론 입문): 1 (0/0/1)
- differential-fields-and-elementary-integration (미분체와 초등함수로 적분하기): 0. 체와 미분의 대수이다.
- differential-forms-and-stokes (미분형식과 스토크스 정리): 2 (0/1/1)
- differential-geometry-of-curves (곡선의 미분기하): 7 (1/4/2)
- differential-geometry-of-surfaces (곡면의 미분기하): 11 (2/6/3)
- differential-topology-intro (미분위상 입문): 7 (2/5/0)
- dirichlet-theorem (디리클레 정리: 등차수열 속의 소수): 0. 지표의 합의 어림이 주이다.
- discrete-probability (이산 확률): 3 (0/1/2)
- dynamical-systems-intro (동역학계 입문): 16 (4/11/1)
- elliptic-curves-intro (타원곡선 입문): 2 (1/0/1)
- ergodic-theory-intro (에르고딕 이론 입문): 2 (0/1/1)
- euclidean-geometry (유클리드 평면기하): 22 (9/10/3)
- field-theory-2 (체론 2: 작도와 원분다항식): 1 (0/0/1)
- fourier-series (푸리에 급수): 4 (3/1/0)
- fourier-transform-and-zeta (푸리에 변환과 제타 함수의 함수 방정식): 4 (0/1/3)
- fractal-geometry-intro (프랙털 기하 입문): 12 (4/8/0)
- free-groups-and-covering-spaces (자유군과 피복 공간): 7 (3/3/1)
- game-theory-intro (게임이론 입문): 3 (0/0/3)
- geometry-of-numbers-intro (격자와 수의 기하): 5 (0/2/3)
- graph-theory-2 (그래프 이론 2): 8 (2/5/1)
- groebner-bases (그뢰브너 기저와 다항식 연립방정식): 1 (0/1/0)
- group-actions-and-sylow (군의 작용과 실로우 정리): 0. 작용의 그림은 군론 2·3 과 대칭 강의에 둔다.
- group-cohomology-intro (군 코호몰로지 입문): 0. 코사슬의 계산이다.
- group-theory-2 (군론 2): 1 (0/0/1)
- group-theory-3 (군론 3: 반직곱과 정규열): 1 (0/0/1)
- hilbert-spaces-intro (힐베르트 공간과 함수해석 입문): 1 (0/0/1)
- homotopy-and-fundamental-group (호모토피와 기본군): 8 (2/6/0)
- hyperbolic-geometry-intro (쌍곡기하 입문): 15 (4/11/0)
- improper-integrals (이상적분): 0. 정적분과 급수 강의의 그림과 겹친다.
- information-theory-intro (정보이론 입문): 1 (0/0/1)
- knot-theory-intro (매듭 이론 입문): 12 (5/5/2)
- lambda-calculus-and-types-intro (람다 계산과 유형론 입문): 1 (0/1/0)
- language-of-math (수학의 언어): 1 (0/0/1)
- lebesgue-integration (르베그 적분과 측도론): 1 (0/1/0)
- lie-algebras-and-root-systems (리 대수와 근계): 4 (2/2/0)
- linear-algebra (선형대수): 1 (0/0/1)
- linear-algebra-2 (선형대수 2): 1 (0/1/0)
- linear-algebra-3 (선형대수 3): 3 (0/2/1)
- linear-algebra-4 (선형대수 4): 0. 조르당 표준형의 계산은 행렬로 충분하다.
- markov-chains (마르코프 연쇄): 1 (0/0/1)
- mathematical-logic-intro (수리논리 입문): 0. 기호열과 증명의 논증이다.
- mathematical-statistics-intro (수리통계학 입문): 2 (0/1/1)
- matrix-groups-and-lie-algebras (행렬군과 리 대수 입문): 2 (0/1/1)
- metric-spaces-and-completeness (거리공간과 완비성): 2 (0/2/0)
- model-theory-intro (모형론 입문): 0. 구조 사이의 논증이고 그림이 일반적인 덩어리가 된다.
- modular-forms-intro (모듈러 형식 입문): 1 (1/0/0)
- modules-2 (가군 2: 텐서곱과 외대수): 0. 가환 그림과 완전열은 본문의 식으로 적힌다.
- modules-over-euclidean-domains (가군과 유클리드 정역 위의 구조 정리): 0. 행렬의 계산이다.
- multivariable-analysis (다변수 해석학): 3 (1/2/0)
- multivariable-analysis-2 (다변수 해석학 2): 3 (0/3/0)
- noncommutative-algebra-intro (비가환환과 반단순 대수 입문): 0. 환과 가군의 대수이다.
- number-fields (대수적 정수론 2: 일반 수체): 3 (1/1/1)
- number-theory-2 (정수론 2): 1 (0/0/1)
- number-theory-3 (정수론 3): 2 (0/2/0)
- number-theory-intro (정수론 입문): 1 (0/0/1)
- numerical-analysis-intro (수치해석 입문): 9 (2/3/4)
- ordinary-differential-equations (상미분방정식 입문): 2 (0/1/1)
- p-adic-numbers (p진수 입문): 1 (0/1/0)
- partial-differential-equations (편미분방정식 입문): 6 (1/3/2)
- partitions-and-q-series (정수 분할과 q-급수): 7 (2/2/3)
- plane-algebraic-curves (대수곡선 입문: 종결식과 베주 정리): 12 (4/7/1)
- plane-topology (조르당 곡선 정리와 평면의 위상): 7 (2/5/0)
- polynomials-fields-and-galois (다항식환과 체): 1 (0/0/1)
- posets-and-matroids (부분순서집합과 매트로이드): 4 (1/2/1)
- primality-and-factoring (소수 판정과 소인수분해 알고리즘): 1 (0/1/0)
- prime-number-theorem (소수 정리): 2 (0/1/1)
- quadratic-forms-and-hasse-minkowski (이차형식과 하세–민코프스키 정리): 0. 국소와 대역의 산술이고 그릴 도형이 없다.
- quadratic-number-fields (대수적 정수론 입문: 이차 수체): 2 (0/2/0)
- quantum-information-intro (양자 정보와 양자 계산 입문): 3 (0/3/0)
- quiver-representations-intro (퀴버의 표현론 입문): 2 (1/0/1)
- ramsey-and-probabilistic-method (램지 이론과 확률론적 방법): 4 (0/1/3)
- random-walks-and-electric-networks (랜덤워크와 전기회로망): 5 (1/3/1)
- representation-theory-2 (유한군의 표현론 2): 0. 지표의 계산이다.
- representation-theory-of-finite-groups (유한군의 표현론): 0. 지표표와 내적의 계산이다.
- representation-theory-of-symmetric-groups (대칭군의 표현론): 6 (1/5/0)
- riemann-integral (리만 적분): 2 (0/2/0)
- ring-theory-2 (환론 2): 1 (0/1/0)
- series-and-power-series (급수와 멱급수): 2 (0/2/0)
- set-theory-2 (집합론 2: 서수와 기수): 1 (0/0/1)
- set-theory-size-order-choice (집합론 기초: 크기, 정렬, 선택): 1 (0/1/0)
- simplicial-homology (단체 호몰로지 입문): 7 (1/4/2)
- simplicial-homology-2 (단체 호몰로지 2: 위상 불변성과 브라우어 고정점 정리): 3 (1/2/0)
- spectral-graph-theory (스펙트럼 그래프 이론): 4 (0/1/3)
- statistical-mechanics-intro (통계역학과 스며들기 입문): 9 (3/5/1)
- stirling-and-de-moivre-laplace (스털링 공식과 드무아브르–라플라스 정리): 1 (0/0/1)
- stochastic-processes-intro (확률과정 입문): 5 (0/3/2)
- symmetry-of-plane-and-space (평면과 공간의 대칭): 11 (4/6/1)
- topology-2 (위상수학 2): 4 (2/1/1)
- topology-intro (위상수학 입문): 1 (0/1/0)
- transcendental-numbers (무리수와 초월수): 0. 어림과 정수성의 논증이다.
- tropical-geometry-intro (열대기하 입문): 13 (2/9/2)
- vector-calculus (벡터 미적분): 2 (0/2/0)

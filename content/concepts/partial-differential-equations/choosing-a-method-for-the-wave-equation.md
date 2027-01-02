---
title: 파동방정식의 방법 고르기
title_en: Choosing a Method for the Wave Equation
aliases: [파동방정식 풀이법의 선택, 파동방정식의 풀이 전략, how to choose a method for the wave equation]
kind: method
field: partial-differential-equations
msc: ["35L05", "35L20", "35A25"]
level: grad
summary: "파동방정식 문제를 받았을 때 방정식, 자료, 영역, 대칭, 매끄러움의 차례로 살펴 방법을 고르는 절차이다. 방법마다 언제 쓰고 어떤 순서로 하고 어디서 막히는지를 표로 모은다. 이 절차를 받치는 네 사실, 곧 자료 나누기, 맞는 함수 빼기, 후보의 오차 재기, 대칭의 이어받기를 증명한다."
requires: [wave-equation-in-several-dimensions, k-times-continuously-differentiable, interval, orthogonal-matrix, bounded-domain-with-smooth-boundary, integral-on-an-open-set, square-integrable-functions-on-an-open-set, derivative-and-monotonicity, finite-propagation-speed-of-waves, energy-method-for-the-wave-equation, dalembert-formula, radial-waves, method-of-spherical-means, kirchhoff-formula-for-the-wave-equation, method-of-descent, wave-equation-in-the-plane, wave-equation-in-odd-dimensions, wave-equation-in-even-dimensions, duhamel-principle-for-the-wave-equation, retarded-potential, fourier-method-for-the-wave-equation, klein-gordon-equation, telegraph-equation, reflection-method-for-waves, eigenfunction-method-for-waves, standing-waves-in-a-box, boundary-data-on-a-half-line, laplace-transform-method-for-waves, boundary-data-at-both-ends, travel-time-coordinates, riemann-method, reflection-and-transmission-of-waves, weak-solutions-of-the-wave-equation-on-the-line, finite-energy-solutions-of-the-wave-equation, semilinear-wave-equation-on-the-line, semilinear-wave-equation-in-space, global-solutions-of-a-defocusing-wave-equation, leapfrog-scheme, implicit-scheme-for-the-wave-equation, vibrating-string]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "10.3.1 The inhomogeneous wave equation, 식 (336)–(343) (pp.142–143); 10.4절, 식 (422)–(431) (pp.158–159)"
    checked: original
    note: "초깃값이 0 이고 외력이 있는 해와 외력이 없고 초깃값이 있는 해를 따로 구해 더하는 절이다. 단계 2와 (1)의 (i)의 생각을 여기서 가져왔다. 10.4절의 뒷부분은 시각에 따르지 않는 해나 경계 조건을 만족하는 함수를 빼서 남은 문제를 더 쉬운 문제로 바꾸며, 단계 2의 뺄셈과 (2)가 이 길이다. (1)의 (ii)와 (3)의 진술과 증명은 이 사이트에서 썼고, 두 표는 이 강의의 항목들을 모은 것이다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.9절 Problem 2.8: Explore symmetry boundary conditions (p.176)"
    checked: original
    note: "자료가 좌우로 대칭이면 u(−x, t) 도 해라는 것을 보이고 영역의 반에서만 계산하는 문제이다. 단계 4와 (4)의 생각이 이것이다. (4)는 이 문제를 직교행렬과 평행이동, 시각 뒤집기로 넓혀 이 사이트에서 진술하고 증명했다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Laplace Operator 절의 정리, wave_equ_Rn.tex:264–376; Nonhomogeneous Wave Equations 절, 1127–1165"
    checked: original
    note: "앞의 것은 평행이동, 회전과 순서를 바꿀 수 있는 선형 미분작용소가 정확히 라플라시안의 다항식이라는 정리이다. (4)의 (i)은 라플라시안의 이 성질과 해의 유일성을 합친 것이다. 뒤의 것은 n 차원에서 해를 외력이 없는 해와 초깃값이 0 인 해의 합으로 나누며, (1)의 (i)과 같은 나누기이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, 외력, $\Omega \times I$에서의 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이다.

**쓸 수 있는 때.** 파동방정식의 문제가 영역, 초깃값, 경계조건, 외력으로 주어졌고 어느 방법부터 해 볼지 정하려고 할 때이다.

**절차.**

- (단계 1) 방정식을 본다. 선형인가, 계수가 상수인가, 질량 항이나 마찰 항이 있는가. 선형이 아니면 단계 2를 건너뛴다.
- (단계 2) 자료를 나눈다. 처음 모양, 처음 속도, 외력, 경계 자료 가운데 하나만 있는 문제들로 쪼갠다((1)). 외력이나 경계의 값에 맞는 함수를 눈으로 찾을 수 있으면 먼저 뺀다((2)).
- (단계 3) 영역과 차원을 본다. 벽이 없으면 차원으로 공식을 고르고, 벽이 있으면 벽의 모양과 경계조건의 종류를 적는다.
- (단계 4) 자료가 지키는 대칭을 찾아 변수의 수를 줄인다((4)).
- (단계 5) 자료의 매끄러움과 묻는 것을 적는다. 묻는 것은 해의 식, 파동이 닿는 때, 진동수, 긴 시간이 지난 뒤의 크기, 몇 점에서의 값 가운데 무엇인가.
- (단계 6) 첫째 표에서 방법을 고르고, 둘째 표에서 그 방법이 막히는 곳에 걸리지 않는지 본다.
- (단계 7) 얻은 식을 후보로 보고 방정식과 자료에서 얼마나 어긋나는지를 재어 참해와의 차를 어림한다((3)).

**첫째 표: 문제에서 방법으로.**

| 공간과 방정식 | 자료나 물음 | 먼저 볼 방법 |
|---|---|---|
| 직선 | 초깃값 | [[dalembert-formula\|달랑베르 공식]] |
| $\mathbb{R}^3$ | 초깃값 | 반지름만의 자료이면 [[radial-waves\|3차원의 구면파]], 아니면 [[method-of-spherical-means\|구면 평균의 방법]] |
| $\mathbb{R}^2$ | 초깃값 | [[method-of-descent\|내려오는 방법]], [[wave-equation-in-the-plane\|평면의 푸아송 공식]] |
| $n \ge 4$인 $\mathbb{R}^n$ | 초깃값 | [[wave-equation-in-odd-dimensions\|홀수 차원]], [[wave-equation-in-even-dimensions\|짝수 차원]]의 공식, [[fourier-method-for-the-wave-equation\|푸리에 변환법]] |
| $\mathbb{R}^n$ | 외력 | [[duhamel-principle-for-the-wave-equation\|파동방정식의 뒤아멜 원리]], $n = 3$이면 [[retarded-potential\|지연 퍼텐셜]] |
| $\mathbb{R}^n$, 질량 항이나 마찰 항 | 해의 식, 긴 시간, 파장마다의 속력 | 푸리에 변환법, [[klein-gordon-equation\|클라인–고르돈 방정식]], [[telegraph-equation\|전신 방정식]] |
| 반공간, 상자, 꼭지각 $\pi/m$의 쐐기 | 벽에서 $u = 0$이거나 법선도함수가 $0$, 파동이 닿는 때 | [[reflection-method-for-waves\|반사와 영상]] |
| 고유함수를 아는 유계 영역 | 진동수, 공명, 긴 시간 | [[eigenfunction-method-for-waves\|고유함수 전개]], [[standing-waves-in-a-box\|상자의 정상파]] |
| 반직선, 구간 | 끝의 값이 $t$의 함수, 로뱅 끝, 추를 단 끝 | [[laplace-transform-method-for-waves\|라플라스 변환법]], [[boundary-data-on-a-half-line\|반직선의 경계에서 보낸 신호]], [[boundary-data-at-both-ends\|양 끝의 경계 자료]] |
| 직선, 속력이 자리에 따라 변함 | 파동이 닿는 때, 해의 식 | [[travel-time-coordinates\|주행 시간 좌표]], 낮은 차수의 항이 남으면 [[riemann-method\|리만의 방법]] |
| 직선, 두 매질 | 반사파와 투과파 | [[reflection-and-transmission-of-waves\|두 매질의 경계에서의 반사와 투과]] |
| 직선이나 유계 영역 | 꺾인 초깃값 | [[weak-solutions-of-the-wave-equation-on-the-line\|연속인 약한 해]], [[finite-energy-solutions-of-the-wave-equation\|유한 에너지 해]] |
| 힘이 $F(u)$ | 해가 있는가, 언제까지 있는가 | [[semilinear-wave-equation-on-the-line\|1차원]]과 [[semilinear-wave-equation-in-space\|3차원]]의 고정점, [[global-solutions-of-a-defocusing-wave-equation\|에너지로 막기]] |
| 어느 영역이나 | 유일성, 에너지, 퍼지는 속력 | [[energy-method-for-the-wave-equation\|에너지 방법]], [[finite-propagation-speed-of-waves\|유한한 전파 속도]] |
| 구간 | 몇 점에서의 값 | [[leapfrog-scheme\|도약법]], [[implicit-scheme-for-the-wave-equation\|음함수 차분법]] |

**둘째 표: 방법마다 쓰는 때, 순서, 막히는 곳.**

| 방법과 쓰는 때 | 순서 | 막히는 곳 |
|---|---|---|
| **달랑베르 공식**: 직선 전체, 상수 계수 | 두 점의 $f$를 평균하고 사이의 $g$를 적분한다 | 두 차원 이상, 질량 항, 변하는 속력 |
| **구면 평균**: $\mathbb{R}^3$ 전체 | 평균에 반지름 $r$를 곱해 줄의 방정식으로 푼 뒤 $r = 0$에서 미분한다 | 벽이 있을 때, $n \ne 1, 3$ |
| **내려오는 방법**: 한 차원 위의 공식을 알 때 | 자료를 새 좌표와 무관하게 올리고, 풀고, 구면을 원판으로 적는다 | 자료가 공 밖에서 $0$이라는 성질은 올리면 없어진다 |
| **뒤아멜 원리**: 초깃값 문제를 풀 수 있고 외력이 있을 때 | $s$마다 처음 속도가 $h(\cdot, s)$인 해를 구해 시각 $t - s$에서의 값을 $s$로 적분한다 | 외력이 $x$에 대해 매끄럽지 않으면 고전적 해가 아닐 수 있다. 비선형 |
| **푸리에 변환법**: $\mathbb{R}^n$ 전체, 상수 계수, 멀리서 작아지는 자료 | $x$로 변환하고, $\xi$마다 상미분방정식을 풀고, 되돌리고, 미분해도 되는지 확인한다 | 벽, $x$에 따르는 계수, 작아지지 않는 자료 |
| **반사**: 평평한 벽, 디리클레나 노이만 조건 | 자료를 홀이나 짝으로 넓히고, 매끄러운지 보고, 전체 공간에서 푼 뒤 제한한다 | 로뱅 조건, 굽은 벽, 거울상이 영역 안에 드는 쐐기 |
| **고유함수 전개**: 유계 영역, 시각과 무관한 동차 경계조건 | 경계값을 빼고, 고유함수를 구하고, 계수마다 상미분방정식을 풀고, 수렴을 확인한다 | 유계가 아닌 영역, 꺾인 자료의 항별 미분, 파동이 닿는 때 읽기 |
| **라플라스 변환법**: 공간이 한 변수, $t \ge 0$, 계수가 $t$와 무관 | $t$로 변환하고, $x$의 상미분방정식을 풀고, 경계조건으로 상수를 정하고, 되돌려 확인한다 | 초깃값이 $0$이 아니면 특수해가 하나 더 든다. $t$에 따르는 계수, 되돌리는 표에 없는 식 |
| **주행 시간 좌표**: 직선, $x$에만 따르는 밀도와 탄성 | 자리를 걸리는 시간으로 바꾸고, 임피던스의 제곱근을 곱해 표준꼴로 만든다 | 퍼텐셜 항이 남으면 이것만으로 풀리지 않는다 |
| **리만의 방법**: 두 변수의 선형 방정식, 특성선이 아닌 직선 위의 초깃값 | 수반 방정식을 풀어 리만 함수를 구하고 삼각형에서 적분한다 | 리만 함수를 모를 때, 공간이 두 변수 이상, 비선형. 해가 있다는 것은 따로 보인다 |
| **반사·투과**: 상수 계수의 두 매질 | 나가는 두 파동을 미지수로 두고 이음매의 두 조건을 푼다 | 계수가 이어져 변할 때 |
| **약한 해, 유한 에너지 해**: 꺾인 자료 | 직선에서는 달랑베르 식을 그대로 쓰고, 유계 영역에서는 고유벡터의 급수를 에너지의 뜻으로 읽는다 | 점마다의 이계도함수를 말할 수 없다 |
| **고정점**: $F(u)$가 있는 방정식, 짧은 시간 | 달랑베르 식이나 키르히호프 공식에 뒤아멜의 적분을 더한 식을 되풀이해 푼다 | 긴 시간은 어림이 따로 있어야 한다 |
| **에너지 방법**: 유일성과 보존, 경계조건이 부호를 줄 때 | $\partial_tu$를 곱해 적분하고 경계의 항을 정리한다 | 해의 식을 주지 않고, 해가 있다는 것도 주지 않는다 |
| **도약법**: 구간에서의 값 | $ck/h \le 1$로 간격을 잡고, 첫 걸음을 따로 정하고, 시각마다 나아간다 | $ck/h > 1$이면 수렴하지 않는 처음 모양이 있다. 꺾인 자료이면 오차의 차수가 떨어진다 |

**안 되는 때.** 방정식이 선형이 아니면 단계 2의 나누기를 할 수 없다. 외력의 진동수가 영역의 고유진동수와 같으면, 외력과 같은 진동수로 떨리는 함수를 빼는 일이 실패할 수 있다. 표는 처음 해 볼 방법을 알려 줄 뿐이고, 그 방법의 가정은 각 항목에서 확인해야 한다.

이 차례는 다음 사실에 기댄다. $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 열린집합이고 $I$는 $0$을 품고 점을 둘 이상 갖는 [[interval|구간]]이다.

1. (**나누기**)
   - (i) $\Omega \times I$에서 $u_1$은 초깃값이 $f$, $0$이고 외력이 $0$인 해, $u_2$는 초깃값이 $0$, $g$이고 외력이 $0$인 해, $u_3$은 초깃값이 $0$, $0$이고 외력이 $h$인 해라 하자. 그러면 $u_1 + u_2 + u_3$은 초깃값이 $f$, $g$이고 외력이 $h$인 해이다.
   - (ii) (처음 모양을 처음 속도로) $I$가 열린구간이고 $v$가 $\Omega \times I$에서 [[k-times-continuously-differentiable|세 번 연속미분가능]]하며 초깃값이 $0$, $f$인 파동방정식의 해이면, $\partial_tv$는 초깃값이 $f$, $0$인 파동방정식의 해이다.
2. (**맞는 함수 빼기**) $b : \Omega \times I \to \mathbb{R}$가 외력이 $h_0$인 방정식의 해라 하자. $\Omega \times I$에서 $u$가 외력이 $h$인 방정식의 해인 것은 정확히 $u - b$가 외력이 $h - h_0$인 방정식의 해일 때이다. 이때 $u - b$의 초깃값은 $u$의 초깃값에서 $b$의 초깃값을 뺀 것이다.
3. (**후보의 오차**)
   - (i) $n \le 3$이고 $u$, $v$가 $\mathbb{R}^n \times I$에서 외력이 차례로 $h$, $h + R$인 방정식의 해라 하자. $R : \mathbb{R}^n \times I \to \mathbb{R}$와 $R$의 $x$의 좌표에 대한 이계 이하의 편도함수는 모두 $\mathbb{R}^n \times I$에서 있고 연속이라 하자. $v - u$의 초깃값을 $\varphi$, $\gamma$라 할 때 $K, L, N, M \ge 0$이 $|\varphi| \le K$, $\lVert \operatorname{grad} \varphi \rVert \le L$, $|\gamma| \le N$, $|R| \le M$을 모든 점에서 만족하면, $\mathbb{R}^n \times I$에서
     $$
     \begin{aligned}
     &|v(x, t) - u(x, t)| \\
     &\ \le K + c|t|L + |t|N \\
     &\qquad + \frac{t^2}{2}M
     \end{aligned}
     $$
     이다.
   - (ii) $\Omega$가 유계이고 [[bounded-domain-with-smooth-boundary|경계가 매끄러우며]] $0 < T \le \infty$라 하자. $w = v - u$가 [[energy-method-for-the-wave-equation|파동방정식의 에너지 방법]]의 $\mathcal{W}_T(\Omega)$의 원소이고, $\partial\Omega \times (0, T)$의 모든 점에서 $w = 0$이거나 모든 점에서 $\partial_\nu w = 0$이라 하자. $R = \partial_t\partial_tw - c^2\operatorname{lap} w$가 $\Omega \times (0, T)$에서 $|R| \le M$을 만족하면, $0 \le t < T$에서
     $$
     \begin{aligned}
     &\sqrt{\mathfrak{E}_w(t)} \\
     &\ \le \sqrt{\mathfrak{E}_w(0)} + Mt\,\sqrt{\frac{|\Omega|}{2}}
     \end{aligned}
     $$
     이다. $\mathfrak{E}_w$는 그 항목의 에너지이고 $|\Omega| = \int_\Omega 1\,dx$이다.
4. (**대칭은 이어진다**) $u$가 $\mathbb{R}^n \times I$에서 외력이 $h$이고 초깃값이 $f$, $g$인 방정식의 해라 하자.
   - (i) $P$가 $n \times n$ [[orthogonal-matrix|직교행렬]], $a \in \mathbb{R}^n$, $\sigma \in \{1, -1\}$이고 $S(x) = Px + a$라 하자. 모든 $x \in \mathbb{R}^n$과 $t \in I$에서 $f(Sx) = \sigma f(x)$, $g(Sx) = \sigma g(x)$, $h(Sx, t) = \sigma h(x, t)$이면 모든 $(x, t) \in \mathbb{R}^n \times I$에서 $u(Sx, t) = \sigma u(x, t)$이다. 특히 $\sigma = -1$이고 $Sx = x$이면 $u(x, t) = 0$이다.
   - (ii) $I$가 $0$에 대하여 대칭이고 $\sigma \in \{1, -1\}$이라 하자. 모든 $(x, t)$에서 $h(x, -t) = \sigma h(x, t)$이고, $\sigma = 1$이면 $g = 0$, $\sigma = -1$이면 $f = 0$이라 하자. 그러면 $u(x, -t) = \sigma u(x, t)$이다.
:::

:::english
Let $n$ be a positive integer and $c$ a positive real number. Points $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, the forcing term, solutions on $\Omega \times I$ and initial data are those of the entry on the wave equation in several dimensions.

**When it applies.** A problem for the wave equation is given by a domain, initial data, boundary conditions and a forcing term, and one has to decide which method to try first.

**Procedure.**

- (Step 1) Look at the equation. Is it linear, are the coefficients constant, is there a mass term or a friction term? If it is not linear, skip Step 2.
- (Step 2) Split the data into problems with only one of initial shape, initial velocity, forcing term and boundary data ((1)). If a function matching the forcing term or the boundary values can be found by inspection, subtract it first ((2)).
- (Step 3) Look at the domain and the dimension. Without walls, choose the formula by the dimension; with walls, write down their shape and the kind of boundary condition.
- (Step 4) Find the symmetries of the data and reduce the number of variables ((4)).
- (Step 5) Write down the smoothness of the data and what is asked: a formula for the solution, the time at which the wave arrives, frequencies, the size after a long time, or values at a few points.
- (Step 6) Choose a method from the first table, and use the second table to see whether the problem runs into a place where that method gets stuck.
- (Step 7) Regard the formula obtained as a candidate, measure by how much it fails the equation and the data, and so estimate its difference from the true solution ((3)).

**First table: from the problem to the method.**

| Space and equation | Data or question | Method to try first |
|---|---|---|
| the line | initial data | d'Alembert's formula |
| $\mathbb{R}^3$ | initial data | spherical waves if the data are radial, otherwise the method of spherical means |
| $\mathbb{R}^2$ | initial data | the method of descent; Poisson's formula in the plane |
| $\mathbb{R}^n$ with $n \ge 4$ | initial data | the formulas in odd and in even dimensions; the Fourier transform method |
| $\mathbb{R}^n$ | a forcing term | Duhamel's principle; for $n = 3$ the retarded potential |
| $\mathbb{R}^n$ with a mass or friction term | a formula, long times, speed for each wavelength | the Fourier transform method; the Klein–Gordon equation; the telegraph equation |
| a half-space, a box, a wedge of angle $\pi/m$ | $u = 0$ or vanishing normal derivative on the walls; arrival times | reflection and images |
| a bounded domain with known eigenfunctions | frequencies, resonance, long times | eigenfunction expansion; standing waves in a box |
| a half-line, an interval | end values depending on $t$, a Robin end, an end with a mass | the Laplace transform method; signals from the boundary of a half-line; boundary data at both ends |
| the line with speed varying in space | arrival times, a formula | travel-time coordinates; Riemann's method if lower-order terms remain |
| the line with two media | reflected and transmitted waves | reflection and transmission at the interface of two media |
| the line or a bounded domain | initial data with corners | continuous weak solutions; finite energy solutions |
| a force $F(u)$ | does a solution exist, and until when | fixed points in dimension one and three; control by the energy |
| any domain | uniqueness, energy, speed of propagation | the energy method; finite propagation speed |
| an interval | values at a few points | the leapfrog scheme; the implicit scheme |

**Second table: when to use each method, in what order, and where it gets stuck.**

| Method and when to use it | Order of work | Where it gets stuck |
|---|---|---|
| **d'Alembert's formula**: the whole line, constant coefficients | average $f$ at two points and integrate $g$ between them | two or more dimensions, a mass term, varying speed |
| **spherical means**: all of $\mathbb{R}^3$ | multiply the mean by the radius $r$, solve the string equation, differentiate at $r = 0$ | walls; $n \ne 1, 3$ |
| **descent**: the formula one dimension higher is known | lift the data independently of the new coordinate, solve, write the sphere as a disc | the property of vanishing outside a ball is lost on lifting |
| **Duhamel's principle**: the initial value problem can be solved and there is a forcing term | for each $s$ find the solution with initial velocity $h(\cdot, s)$ and integrate its value at time $t - s$ over $s$ | if the forcing term is not smooth in $x$ the result may fail to be a classical solution; nonlinearity |
| **Fourier transform**: all of $\mathbb{R}^n$, constant coefficients, data small far away | transform in $x$, solve an ordinary differential equation for each $\xi$, invert, check that differentiation is allowed | walls, coefficients depending on $x$, data that do not become small |
| **reflection**: flat walls, Dirichlet or Neumann condition | extend the data oddly or evenly, check smoothness, solve on the whole space, restrict | Robin conditions, curved walls, wedges in which an image falls inside the domain |
| **eigenfunction expansion**: bounded domains, homogeneous boundary conditions independent of time | remove the boundary values, find the eigenfunctions, solve an ordinary differential equation for each coefficient, check convergence | unbounded domains, termwise differentiation for data with corners, reading off arrival times |
| **Laplace transform**: one space variable, $t \ge 0$, coefficients independent of $t$ | transform in $t$, solve the ordinary differential equation in $x$, fix the constants by the boundary conditions, invert and check | nonzero initial data cost one more particular solution; coefficients depending on $t$; expressions not in the table of inverses |
| **travel-time coordinates**: the line, density and elasticity depending on $x$ only | replace position by travel time and multiply by the square root of the impedance to reach the standard form | if a potential term remains, this alone does not solve the problem |
| **Riemann's method**: linear equations in two variables, initial data on a line that is not characteristic | solve the adjoint equation for the Riemann function and integrate over the triangle | unknown Riemann function, two or more space variables, nonlinearity; existence has to be shown separately |
| **reflection and transmission**: two media with constant coefficients | take the two outgoing waves as unknowns and solve the two conditions at the joint | coefficients varying continuously |
| **weak and finite energy solutions**: data with corners | on the line use d'Alembert's expression as it stands; on a bounded domain read the series of eigenvectors in the sense of the energy | nothing can be said about second derivatives point by point |
| **fixed point**: equations with $F(u)$, short times | iterate the formula made of d'Alembert's expression or Kirchhoff's formula and Duhamel's integral | long times need a separate estimate |
| **energy method**: uniqueness and conservation, when the boundary condition gives a sign | multiply by $\partial_tu$, integrate, and sort the boundary terms | it gives no formula for the solution and does not show that one exists |
| **leapfrog scheme**: values on an interval | choose the steps with $ck/h \le 1$, fix the first step separately, advance in time | if $ck/h > 1$ there are initial shapes for which it does not converge; for data with corners the order of the error drops |

**When it fails.** If the equation is not linear, the splitting of Step 2 is impossible. If the frequency of the forcing term equals an eigenfrequency of the domain, subtracting a function that oscillates with the frequency of the forcing term may fail. The tables only say which method to try first; the hypotheses of that method must be checked in its own entry.

The procedure rests on the following facts. Here $\Omega \subseteq \mathbb{R}^n$ is a nonempty open set and $I$ is an interval containing $0$ and at least two points.

1. (Splitting)
   - (i) On $\Omega \times I$ let $u_1$ be a solution with initial data $f$, $0$ and no forcing term, $u_2$ a solution with initial data $0$, $g$ and no forcing term, and $u_3$ a solution with initial data $0$, $0$ and forcing term $h$. Then $u_1 + u_2 + u_3$ is a solution with initial data $f$, $g$ and forcing term $h$.
   - (ii) (From initial velocity to initial shape) If $I$ is an open interval and $v$ is a three times continuously differentiable solution of the wave equation on $\Omega \times I$ with initial data $0$, $f$, then $\partial_tv$ is a solution of the wave equation with initial data $f$, $0$.
2. (Subtracting a matching function) Let $b : \Omega \times I \to \mathbb{R}$ be a solution of the equation with forcing term $h_0$. Then $u$ is a solution on $\Omega \times I$ of the equation with forcing term $h$ if and only if $u - b$ is a solution of the equation with forcing term $h - h_0$. In that case the initial data of $u - b$ are those of $u$ minus those of $b$.
3. (Error of a candidate)
   - (i) Let $n \le 3$ and let $u$, $v$ be solutions on $\mathbb{R}^n \times I$ of the equations with forcing terms $h$, $h + R$ respectively. Let $R : \mathbb{R}^n \times I \to \mathbb{R}$ and all its partial derivatives of order at most two in the coordinates of $x$ exist and be continuous on $\mathbb{R}^n \times I$. Let $\varphi$, $\gamma$ be the initial data of $v - u$. If $K, L, N, M \ge 0$ satisfy $|\varphi| \le K$, $\lVert \operatorname{grad} \varphi \rVert \le L$, $|\gamma| \le N$, $|R| \le M$ at all points, then on $\mathbb{R}^n \times I$
     $$
     \begin{aligned}
     &|v(x, t) - u(x, t)| \\
     &\ \le K + c|t|L + |t|N \\
     &\qquad + \frac{t^2}{2}M .
     \end{aligned}
     $$
   - (ii) Let $\Omega$ be bounded with smooth boundary and $0 < T \le \infty$. Let $w = v - u$ belong to the class $\mathcal{W}_T(\Omega)$ of the entry on the energy method for the wave equation, and suppose that either $w = 0$ at every point of $\partial\Omega \times (0, T)$ or $\partial_\nu w = 0$ at every such point. If $R = \partial_t\partial_tw - c^2\operatorname{lap} w$ satisfies $|R| \le M$ on $\Omega \times (0, T)$, then for $0 \le t < T$
     $$
     \begin{aligned}
     &\sqrt{\mathfrak{E}_w(t)} \\
     &\ \le \sqrt{\mathfrak{E}_w(0)} + Mt\,\sqrt{\frac{|\Omega|}{2}} .
     \end{aligned}
     $$
     Here $\mathfrak{E}_w$ is the energy of that entry and $|\Omega| = \int_\Omega 1\,dx$.
4. (Symmetry is inherited) Let $u$ be a solution on $\mathbb{R}^n \times I$ of the equation with forcing term $h$ and initial data $f$, $g$.
   - (i) Let $P$ be an $n \times n$ orthogonal matrix, $a \in \mathbb{R}^n$, $\sigma \in \{1, -1\}$ and $S(x) = Px + a$. If $f(Sx) = \sigma f(x)$, $g(Sx) = \sigma g(x)$ and $h(Sx, t) = \sigma h(x, t)$ for all $x \in \mathbb{R}^n$ and $t \in I$, then $u(Sx, t) = \sigma u(x, t)$ for all $(x, t) \in \mathbb{R}^n \times I$. In particular $u(x, t) = 0$ if $\sigma = -1$ and $Sx = x$.
   - (ii) Let $I$ be symmetric about $0$ and $\sigma \in \{1, -1\}$. Suppose that $h(x, -t) = \sigma h(x, t)$ for all $(x, t)$, and that $g = 0$ if $\sigma = 1$ and $f = 0$ if $\sigma = -1$. Then $u(x, -t) = \sigma u(x, t)$.
:::

## 직관

방법마다 지워 주는 어려움이 다릅니다. 구면 평균은 차원을 지우고, 반사는 벽을 지우고, 푸리에 변환과 고유함수 전개는 공간의 미분을 곱셈으로 바꿉니다. 라플라스 변환은 시각의 미분을 곱셈으로 바꾸고, 주행 시간 좌표는 변하는 속력을 지웁니다. 그래서 문제에서 가장 성가신 것이 무엇인지부터 찾습니다.

파동을 보는 눈은 크게 둘입니다. 하나는 나아가는 모양을 따라가는 눈입니다. 달랑베르 공식, 구면 평균, 반사, 주행 시간 좌표가 여기에 듭니다. 언제 어디에 닿는지가 곧바로 보입니다. 다른 하나는 제자리에서 떨리는 모양으로 나누는 눈입니다. 푸리에 변환과 고유함수 전개가 여기에 듭니다. 진동수와 에너지가 곧바로 보입니다. 같은 해를 두 눈으로 적을 수 있을 때도 많지만, 한쪽에서 한눈에 보이는 것이 다른 쪽에서는 긴 계산이 됩니다.

나누기가 먼저인 까닭은 자료의 종류마다 맞는 도구가 다르기 때문입니다. 끝을 흔드는 줄에 외력까지 있으면 한 방법으로는 번거롭지만, 끝을 흔드는 문제와 외력만 있는 문제로 쪼개면 저마다 한 줄의 공식이 됩니다.

열방정식에서는 시각을 길이의 제곱과 견주었습니다. 여기서는 시각을 거리 나누기 속력과 견줍니다. 벽까지의 거리가 $d$일 때 $ct < d$이면 그 점은 벽이 있다는 것을 아직 모르므로, 벽이 없는 공간의 공식을 그대로 써도 됩니다. 벽을 여러 번 오간 뒤라면 고유함수 쪽이 편합니다.

마지막 점검은 방법을 가리지 않습니다. 형식적인 계산으로 얻은 식이라도, 방정식과 자료에서 어긋난 만큼만 답에서 벗어납니다. 다만 (3)의 (i)에는 $\operatorname{grad} \varphi$의 크기 $L$이 들어 있습니다. 공간에서는 처음 모양의 작은 주름이 한 점에 모여 커질 수 있기 때문입니다.

## 왜 올바른가

**(1)과 (2).** (1)의 (i)과 (2)는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (1)의 (i)과 (v), 곧 해의 일차결합이 외력의 일차결합에 대한 해라는 것에서 나옵니다. (2)에서는 $u - b$와 $(u - b) + b$에 씁니다. 초깃값도 같은 일차결합입니다.

(1)의 (ii). $v$가 세 번 연속미분가능하므로 같은 항목의 (5)에 의해 $\partial_tv$는 파동방정식의 해입니다. $\partial_tv(x, 0) = f(x)$입니다. 또 $v(\cdot, 0) = 0$이므로
$$
\begin{aligned}
\partial_t\partial_tv(x, 0) &= c^2\operatorname{lap} v(x, 0) \\
&= 0
\end{aligned}
$$
입니다. 따라서 초깃값은 $f$, $0$입니다.

**(3)의 (i).** $w = v - u$는 외력이 $R$이고 초깃값이 $\varphi$, $\gamma$인 해입니다. $n < 3$이면 $m = 3 - n$으로 두고
$$
\begin{aligned}
W(x \frown y, t) &= w(x, t), \\
H(x \frown y, t) &= R(x, t) \quad (y \in \mathbb{R}^m)
\end{aligned}
$$
로 올리고, $n = 3$이면 $W = w$, $H = R$라 합니다. 여러 차원의 파동방정식의 (2)에 의해 $W$는 $\mathbb{R}^3 \times I^\circ$에서 외력이 $H$인 방정식의 해입니다. $w$와 그 일계 편도함수가 $\mathbb{R}^n \times I$까지 연속으로 넓혀지므로 $W$도 그렇고, $W$는 $\mathbb{R}^3 \times I$에서 해입니다. 초깃값은 $\varphi$, $\gamma$를 올린 것이고, 올려도 값의 크기와 그래디언트의 크기는 그대로입니다.

$H$의 $x$의 좌표에 대한 이계 이하의 편도함수가 모두 연속이므로 [[retarded-potential|지연 퍼텐셜]]의 (1)의 (ii)에 의해 $\operatorname{Ret} H$는 외력이 $H$이고 초깃값이 $0$인 해이고, (2)의 (i)에 의해 $|\operatorname{Ret} H| \le \frac{t^2}{2}M$입니다. (2)에 의해 $W - \operatorname{Ret} H$는 외력이 없고 초깃값이 $W$와 같은 해입니다. [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (4)에 의해 그 값은 구면 위의 평균이고, 평균하는 값은 모두 $K + c|t|L + |t|N$ 이하입니다. 둘을 더하면 됩니다.

**(3)의 (ii).** 에너지 방법의 (1)의 경계 적분은 $0$입니다. 경계에서 늘 $w = 0$이면 $\partial_tw = 0$이고, 아니면 $\partial_\nu w = 0$이기 때문입니다. $\Omega$에서 $\partial_tw$는 유계인 연속함수이므로 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1)에 의해 $0 < t < T$에서
$$
\begin{aligned}
|\mathfrak{E}_w'(t)| &= \Bigl|\int_\Omega R\,\partial_tw\,dx\Bigr| \\
&\le M\sqrt{|\Omega|}\,\Bigl(\int_\Omega (\partial_tw)^2\Bigr)^{1/2} \\
&\le M\sqrt{2|\Omega|}\,\sqrt{\mathfrak{E}_w(t)}
\end{aligned}
$$
입니다. $\varepsilon > 0$이면 $\sqrt{\mathfrak{E}_w + \varepsilon}$은 $[0, T)$에서 연속이고 $(0, T)$에서 미분가능하며 그 도함수는 $\frac{\mathfrak{E}_w'}{2\sqrt{\mathfrak{E}_w + \varepsilon}} \le M\sqrt{|\Omega|/2}$입니다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)을 $\sqrt{\mathfrak{E}_w(t) + \varepsilon} - Mt\sqrt{|\Omega|/2}$에 쓰면
$$
\begin{aligned}
&\sqrt{\mathfrak{E}_w(t) + \varepsilon} \\
&\ \le \sqrt{\mathfrak{E}_w(0) + \varepsilon} + Mt\sqrt{|\Omega|/2}
\end{aligned}
$$
이고, $\varepsilon \to 0$으로 보냅니다.

**(4).** (i) $v(x, t) = \sigma u(Sx, t)$로 둡니다. 여러 차원의 파동방정식의 (1)의 (i), (ii), (v)에 의해 $v$는 외력이 $\sigma h(Sx, t) = h(x, t)$인 방정식의 해이고, 초깃값은 $\sigma f(Sx) = f(x)$, $\sigma g(Sx) = g(x)$입니다($\sigma^2 = 1$). [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)에 의해 $v = u$입니다. $\sigma = -1$이고 $Sx = x$이면 $u(x, t) = -u(x, t)$입니다.

(ii) $v(x, t) = \sigma u(x, -t)$는 같은 까닭으로 외력이 $\sigma h(x, -t) = h(x, t)$인 해이고, 초깃값은 $\sigma f$, $-\sigma g$입니다. $\sigma = 1$이면 $g = 0$이므로 초깃값이 $f$, $0$이고, $\sigma = -1$이면 $f = 0$이므로 $0$, $g$입니다. 어느 쪽이든 $u$의 초깃값과 같으므로 $v = u$입니다.

## 예시와 반례

:::example[절차대로 풀기: 세 가지 자료가 섞인 공간]
$\mathbb{R}^3 \times \mathbb{R}$에서 외력이 $h(x, t) = \sin x_2$이고 초깃값이 $f(x) = \cos x_1$, $g(x) = (1 - \lVert x \rVert^2)_+^3$인 해를 구합니다. $s_+ = \max(s, 0)$입니다.

단계 1. 선형이고 계수가 상수입니다.

단계 2. 외력은 시각에 따르지 않습니다. $-c^2\operatorname{lap} b = \sin x_2$인 $b$로 $b(x) = c^{-2}\sin x_2$가 눈에 보입니다. (2)에 의해 $u - b$는 외력이 없고 초깃값이 $\cos x_1 - c^{-2}\sin x_2$, $g$인 해입니다. (1)에 의해 세 조각으로 나눕니다.

단계 3과 4. 공간은 $\mathbb{R}^3$ 전체입니다. $\cos x_1$은 $x_2$, $x_3$의 방향으로 옮겨도 그대로이므로 (4)에 의해 해도 $x_1$과 $t$만의 함수이고, 줄의 문제가 됩니다. $\sin x_2$도 마찬가지입니다. $g$는 반지름만의 함수입니다.

단계 5와 6. 앞의 두 조각은 [[dalembert-formula|달랑베르 공식]]으로 $\cos ct\cos x_1$과 $-c^{-2}\cos ct\sin x_2$입니다. 셋째 조각은 [[radial-waves|3차원의 구면파]]의 (4)에 있습니다. 더하면 $r = \lVert x \rVert > 0$에서
$$
\begin{aligned}
&u(x, t) = \cos ct\cos x_1 \\
&\ + \frac{1 - \cos ct}{c^2}\sin x_2 \\
&\ + \frac{1}{16cr}\Bigl(\bigl(1 - (r - ct)^2\bigr)_+^4 \\
&\qquad - \bigl(1 - (r + ct)^2\bigr)_+^4\Bigr)
\end{aligned}
$$
입니다.

단계 7. $t = 0$이면 둘째 줄과 그 아래가 $0$이 되어 $\cos x_1$만 남습니다. 둘째 줄을 방정식에 넣으면 $\partial_t\partial_t$가 $\cos ct\sin x_2$, $c^2\operatorname{lap}$이 $-(1 - \cos ct)\sin x_2$이므로 그 차가 $\sin x_2$입니다. 외력이 맞습니다.
:::

:::example[벽이 있는 줄에서 긴 시각의 값 하나]
길이가 $1$인 줄의 처음 모양이 $f(x) = x(1 - x)$이고 처음 속도가 $0$입니다. 양 끝은 붙잡혀 있습니다. $t = \frac{100.3}{c}$에서 가운데의 값을 구합니다.

$f''(0) \ne 0$이므로 [[vibrating-string|양 끝을 붙잡은 줄]]의 (3)에 의해 고전적 해는 없습니다. 첫째 표에서는 꺾인 초깃값을 적은 칸으로 갑니다. 홀인 $2$-주기 연장 $\widetilde{f}$의 달랑베르 식이 [[weak-solutions-of-the-wave-equation-on-the-line|연속인 약한 해]]입니다. 묻는 것이 한 점의 값이므로 반사가 알맞습니다. $ct = 100.3$에서 주기 $2$를 $50$번 빼면 $0.3$이 남아
$$
\begin{aligned}
&u\bigl(\tfrac12, \tfrac{100.3}{c}\bigr) \\
&= \tfrac12\bigl(f(0.8) + f(0.2)\bigr) = 0.16
\end{aligned}
$$
입니다. 사인 급수로는 같은 값을 얻으려고 여러 항을 더해야 하고, 도약법으로는 쉰 번의 왕복을 모두 따라가야 합니다. 거꾸로 이 줄이 내는 소리의 세기를 진동수마다 알고 싶으면 사인 급수의 계수를 봅니다.
:::

:::example[작은 비선형 힘을 버려도 되는지 재기]
$v$가 $\mathbb{R} \times \mathbb{R}$에서 $\partial_t\partial_tv = c^2\,\partial_1\partial_1v - \frac{1}{100}\sin v$의 해이고 $u$가 초깃값이 $v$와 같은 파동방정식의 해라 합시다. $v$를 파동방정식의 후보로 보면 $R(x, t) = -\frac{1}{100}\sin v(x, t)$입니다. $v$가 두 번 연속미분가능하므로 $R$도 그렇고 $|R| \le \frac{1}{100}$입니다. (3)의 (i)에서 $K = L = N = 0$이므로
$$
|v(x, t) - u(x, t)| \le \frac{t^2}{200}
$$
입니다. $|t| \le 1$이면 $0.005$ 안에서 맞습니다. 열방정식에서는 이런 오차가 $t$에 비례했지만 여기서는 $t^2$에 비례합니다. 힘이 속도를 키우고 속도가 다시 값을 키우기 때문입니다.
:::

:::counterexample[공명하는 외력에 맞는 함수를 빼려 할 때]
$c = 1$이고 길이가 $\pi$인 줄의 양 끝이 $0$이며 외력이 $h(x, t) = \cos t\sin x$, 초깃값이 $0$이라 합시다. 외력과 같은 진동수로 떨리는 $b(x, t) = \cos t\,B(x)$를 빼려면 $B'' + B = -\sin x$, $B(0) = B(\pi) = 0$이어야 합니다. 양쪽에 $\sin x$를 곱해 적분하고 왼쪽을 두 번 부분적분하면 왼쪽은 $0$인데 오른쪽은 $-\frac{\pi}{2}$입니다. 그런 $B$는 없습니다.

실제의 해는 $u(x, t) = \frac{1}{2}t\sin t\sin x$입니다. 진폭이 $t$에 비례해 커지므로 $\cos t\,B(x)$ 꼴일 수 없습니다. 이럴 때는 빼지 않고 [[eigenfunction-method-for-waves|고유함수 전개]]로 계수의 방정식을 풉니다.
:::

:::counterexample[매끄러움이 모자란데 시각으로 미분할 때]
(1)의 (ii)에서 세 번 연속미분가능하다는 조건을 뺄 수 없습니다. 직선에서 $f(x) = x|x|$라 합시다. $f$는 연속미분가능하므로 초깃값이 $0$, $f$인 해 $v$가 달랑베르 공식으로 있습니다. 그런데
$$
\begin{aligned}
&\partial_tv(x, t) \\
&= \tfrac12\bigl(f(x + ct) + f(x - ct)\bigr)
\end{aligned}
$$
의 $t = 0$에서의 값 $f$는 $x = 0$에서 두 번 미분가능하지 않습니다. 달랑베르 공식의 (1)의 (iii)에 의해 직선의 해의 처음 모양은 두 번 연속미분가능하므로 $\partial_tv$는 해가 아닙니다. 연속인 약한 해일 뿐입니다.
:::

## 확인 질문

:::check[반공간 $\{x \in \mathbb{R}^3 : x_3 > 0\}$의 벽에서 $u = 0$이고 처음 모양은 $0$이다. 처음 속도는 $a = (0, 0, 5)$를 중심으로 하고 반지름이 $1$인 공 밖에서 $0$이며 $a$까지의 거리만의 함수이다. 어떤 방법을 어떤 차례로 쓰겠는가?]
벽이 평평하고 디리클레 조건이므로 단계 3에서 반사를 고릅니다. 처음 속도를 $x_3$에 대해 홀로 넓히면 공이 둘 생깁니다. 단계 2대로 둘을 따로 풉니다. 저마다 중심까지의 거리만의 함수이므로 단계 4에서 구면파의 식이 됩니다. 두 식을 부호를 달리해 더한 것이 답입니다. 처음 속도가 두 번 연속미분가능하면 벽 가까이에서 $0$이므로 연장도 매끄럽습니다. 묻는 것이 메아리의 시각이라면 두 중심까지의 거리만 재면 됩니다.
:::

:::check[(4)의 (i)은 유계인 영역에서도 쓸 수 있는가? 예를 들어 가운데에 대하여 대칭인 처음 모양을 가진, 양 끝을 붙잡은 줄이 그렇다.]
됩니다. 증명에서 쓴 것은 $u(Sx, t)$가 같은 문제의 해라는 것과 해가 하나뿐이라는 것 둘입니다. 영역과 경계조건이 $S$로 그대로이면 첫째가 성립하고, 둘째는 줄에서는 양 끝을 붙잡은 줄의 (3)이, 경계가 매끄러운 유계 영역의 $\mathcal{W}_T(\Omega)$에서는 에너지 방법의 (2)의 (v)가 맡습니다. 그래서 길이가 $1$인 그 줄은 늘 $x = \frac12$에 대하여 대칭입니다.
:::

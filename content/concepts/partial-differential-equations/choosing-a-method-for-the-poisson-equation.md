---
title: 푸아송 방정식을 푸는 방법 고르기
title_en: Choosing a Method for the Poisson Equation
aliases: [푸아송 방정식의 방법 선택, 라플라스 방정식의 방법 고르기, 경계값 문제의 분류표, choosing a solution method]
kind: method
field: partial-differential-equations
msc: ["35J05", "35J25", "35A25"]
level: grad
summary: "라플라스 방정식이나 푸아송 방정식의 문제를 받았을 때 어느 방법을 먼저 써 볼지 정하는 절차이다. 영역이 유계인지, 대칭이 있는지, 무엇이 0 인지, 차원이 얼마인지, 자료가 얼마나 매끄러운지, 식이 필요한지 수가 필요한지를 차례로 묻는다. 문제를 나누는 규칙과 근사한 답의 오차를 어림하는 부등식을 함께 둔다."
requires: [dirichlet-problem-for-continuous-data, newtonian-potential-at-infinity, newtonian-potential-of-bounded-data, hoelder-continuous-data-for-the-poisson-equation, radial-poisson-equation, poisson-kernel-of-a-ball, green-function-of-the-half-space, method-of-images, images-in-a-slab, conformal-mapping-method, separation-of-variables-for-laplace-equation, dirichlet-problem-on-a-box-by-series, dirichlet-problem-in-a-cylinder, solid-harmonic-expansions, eigenfunction-expansion-for-the-poisson-equation, rate-of-eigenfunction-expansions, perron-method, exterior-cone-condition, exterior-dirichlet-problem, boundary-value-problems-for-the-laplacian, neumann-and-robin-problems-in-weak-form, weak-solution-of-the-dirichlet-problem, regularity-up-to-the-boundary, interior-schauder-estimate, five-point-scheme, error-of-the-five-point-scheme, linear-finite-elements-on-triangles, finite-element-error-for-the-poisson-equation, harmonic-function-in-rn, vector-fields-and-forms, open-set-in-metric-space, open-ball, interior-and-closure, boundary]
sources:
  - ref: dionne-partial-differential-equations
    loc: "변수분리를 쓸 수 있는 영역에 관한 말 laplace.tex:4259–4265, 페론의 방법과 퍼텐셜의 방법의 견줌 laplace.tex:3678–3690"
    checked: original
    note: "출처에서 가져온 것은 두 곳의 짧은 견줌이다. 변수분리는 직사각형이나 구처럼 모양이 좋은 영역에만 쓰이고, 페론의 방법은 더 일반의 경계에서 해가 있다는 것을 주지만 식은 주지 않는다. 이것을 앞 항목들의 가정과 함께 묻는 차례로 늘어놓은 절차와 (1), (2)는 이 항목에서 다시 세운 것이다."
  - ref: clason-finite-element-methods
    loc: "6 Error estimates for the finite element approximation, Theorem 6.1 (p.46), Theorem 6.2 (p.47)"
    checked: original
    note: "출처의 오차 어림은 해가 속하는 소볼레프 공간의 차수를 가정에 둔다. 이 항목의 다섯째 단계에서 수를 구하기 전에 해의 매끄러움부터 보게 한 까닭이 이것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 [[open-set-in-metric-space|열린집합]], $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다. $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. 부호는
$$
-\operatorname{lap} u = f \quad (\Omega\text{에서})
$$
로 적는다. 기본해와 그린 함수의 항목은 $\operatorname{lap} u = f$로 적으므로, 거기의 식을 쓸 때는 $f$에 $-f$를 넣는다.

**방법 고르기**는 이 방정식의 문제를 받았을 때 먼저 써 볼 방법을 정하는 다음 절차이다.

- **쓸 수 있는 때.** 방정식이 위의 꼴이거나 $-\operatorname{lap} u - \mu u = f$ 또는 $-\operatorname{div}(A\operatorname{grad} u) + c_0u = f$이고, 영역과 자료와 경계 조건을 모두 적을 수 있을 때.
- **첫째 단계: 문제가 다 적혔는지 본다.**
  - $\Omega$가 유계가 아니면 무한대의 조건을 적는다. 전체 공간과 공의 바깥에서 $n \ge 3$이면 $0$으로 간다는 조건을, 평면의 바깥 문제와 반공간과 판에서는 유계라는 조건을 쓴다. 전체 평면에서는 먼저 $\int f$를 계산한다. $0$이 아니면 유계인 해가 없다.
  - 경계 조건이 노이만 조건이면 양립 조건을 확인한다. 맞지 않으면 해가 없고 여기서 끝난다.
  - 방정식이 $-\operatorname{lap} u - \mu u = f$이고 경계에서 $u = 0$이면 $\mu$가 디리클레 고윳값인지 본다.
- **둘째 단계: 나눈다.** $-\operatorname{lap} v = f$인 $v$를 하나 찾아 (1)로 $f$를 없애거나, 경계값을 $0$으로 만든다. $f$가 상수나 다항식이나 거리만의 함수이면 $v$를 손으로 찾는다.
- **셋째 단계: 대칭이 있는지 보고 식을 찾는다.** 위에서부터 차례로 보고, 처음 맞는 줄의 방법을 써 본다. $n = 1$이면 두 번 적분하면 되므로 목록을 볼 것이 없다.
  - 전체 공간이고 $f$가 어떤 공 밖에서 $0$이면 뉴턴 퍼텐셜.
  - 공, 껍질, 공의 바깥이고 자료가 중심까지의 거리만의 함수이면 [[radial-poisson-equation|방사형 푸아송 방정식]].
  - 삼차원의 공, 껍질, 공의 바깥이고 $f = 0$이며 경계값이 다항식이면 [[solid-harmonic-expansions|입체 조화함수 전개]]. 합이 유한하다.
  - 공에서 $f = 0$이고 경계값이 연속이면 [[poisson-kernel-of-a-ball|공의 푸아송 핵]], 반공간에서 경계값이 유계이고 연속이면 [[green-function-of-the-half-space|반공간의 푸아송 핵]].
  - 벽이 반사로 닫히면, 곧 벌어진 각이 $\frac{\pi}{m}$인 쐐기, 좌표 몇 개가 양수인 구석, 이것을 공으로 자른 것이면 [[method-of-images|영상법]], 나란한 두 벽 사이이면 [[images-in-a-slab|판 사이의 영상]].
  - 평면의 단일연결 영역이고 원판이나 상반평면으로 보내는 사상을 식으로 알면 [[conformal-mapping-method|등각사상]].
  - 상자나 원기둥이고 $f = 0$이며 면마다 경계 조건의 종류가 하나이면 [[separation-of-variables-for-laplace-equation|변수분리]].
  - 상자나 원판이고 경계에서 $u = 0$이며 $f$가 $0$이 아니면 [[eigenfunction-expansion-for-the-poisson-equation|고유함수 전개]].
- **넷째 단계: 맞는 줄이 없으면 해가 있는지부터 정한다.** 유계이고 경계값이 연속이며 $f$가 유계이고 국소적으로 횔더 연속이면 경계점마다 정칙인지 본다([[dirichlet-problem-for-continuous-data|연속인 자료의 디리클레 문제]]의 (2), [[exterior-cone-condition|바깥 원뿔 조건]]의 (3)). $f$가 제곱적분가능하기만 하거나, 계수가 변하거나, 경계가 매끄러운 유계 연결 영역의 노이만 조건이나 로뱅 조건 $\partial_\nu u + \beta u = h$($\beta \ge 0$)이면 약한 해를 쓴다.
- **다섯째 단계: 수가 필요하면 계산법을 고른다.** 변이 격자에 맞으면 [[five-point-scheme|5점 차분법]], 비스듬한 변이 있는 다각형이면 [[linear-finite-elements-on-triangles|삼각형의 일차 유한요소]]. 계산하기 전에 해가 경계까지 얼마나 매끄러운지 본다. 오차가 줄어드는 빠르기가 거기에 달려 있다.
- **여섯째 단계: 확인한다.** 얻은 함수를 방정식과 경계 조건에 넣고, 정확히 맞지 않으면 (2)로 오차를 어림한다.
- **안 되는 때.** 셋째 단계의 목록은 식을 찾는 차례일 뿐이다. 맞는 줄이 없다고 해가 없는 것이 아니고, 맞는 줄이 있다고 그 식이 계산하기 좋은 것도 아니다. 넷째 단계는 해의 값을 주지 않는다. 비선형 방정식과 경계적분으로 푸는 방법은 이 절차에 들어 있지 않다.

절차의 둘째 단계와 여섯째 단계는 다음 사실에 기댄다. $\Omega$는 유계이고, $\overline{\Omega}$에서 연속이며 $\Omega$에서 두 번 연속미분가능한 실숫값 함수 전체를 $\mathcal{X}$로 쓴다.

1. (**나누기**) $v \in \mathcal{X}$라 하자. $u \in \mathcal{X}$가 $\Omega$에서 $-\operatorname{lap} u = f$이고 $\partial\Omega$에서 $u = g$인 것은 정확히, $u - v \in \mathcal{X}$가 $\Omega$에서 $-\operatorname{lap}(u - v) = f + \operatorname{lap} v$이고 $\partial\Omega$에서 $u - v = g - v$인 것이다. 특히
   - (i) $\Omega$에서 $-\operatorname{lap} v = f$이면 $u - v$는 경계값이 $g - v$인 조화함수이다.
   - (ii) $\partial\Omega$에서 $v = g$이면 $u - v$는 경계에서 $0$이고 오른쪽은 $f + \operatorname{lap} v$이다.
2. (**답의 오차**) $u, w \in \mathcal{X}$이고 실수 $\eta \ge 0$, $\varepsilon \ge 0$이 $\partial\Omega$에서 $|u - w| \le \eta$, $\Omega$에서 $|\operatorname{lap} u - \operatorname{lap} w| \le \varepsilon$을 만족하며 $\Omega$가 [[open-ball|닫힌 공]] $C(p, \rho)$에 포함된다고 하자($\rho > 0$). 그러면 $\overline{\Omega}$의 모든 점에서
   $$
   \begin{aligned}
   &|u(x) - w(x)| \\
   &\quad \le \eta + \frac{\varepsilon}{2n}\bigl(\rho^2 - \lVert x - p \rVert^2\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty open set. Write the equation as $-\operatorname{lap} u = f$ in $\Omega$. The entries on fundamental solutions and Green's functions use $\operatorname{lap} u = f$, so put $-f$ for $f$ when using their formulas.

**Choosing a method** is the following procedure for deciding what to try first.

- **When it applies.** The equation has the form above, or $-\operatorname{lap} u - \mu u = f$, or $-\operatorname{div}(A\operatorname{grad} u) + c_0u = f$, and the domain, data and boundary conditions can all be written down.
- **Step 1: is the problem complete?** If $\Omega$ is unbounded, state the condition at infinity: decay to $0$ on the whole space or outside a ball when $n \ge 3$; boundedness for plane exterior problems, half-spaces and slabs. On the whole plane compute $\int f$ first; if it is not $0$ there is no bounded solution. For a Neumann condition check compatibility; if it fails there is no solution. For $-\operatorname{lap} u - \mu u = f$ with $u = 0$ on the boundary, check whether $\mu$ is a Dirichlet eigenvalue.
- **Step 2: split.** Find some $v$ with $-\operatorname{lap} v = f$ and remove $f$ by (1), or make the boundary values zero. If $f$ is constant, polynomial or a function of distance, find $v$ by hand.
- **Step 3: look for symmetry and a formula.** Go down the list and try the first line that fits. If $n = 1$, just integrate twice.
  - Whole space, $f$ zero outside a ball: the Newtonian potential.
  - Ball, shell or exterior of a ball with data depending only on the distance to the centre: the radial equation.
  - Ball, shell or exterior of a ball in dimension three, $f = 0$, polynomial boundary values: solid harmonics; the sum is finite.
  - Ball, $f = 0$, continuous boundary values: the Poisson kernel of the ball; half-space with bounded continuous boundary values: the Poisson kernel of the half-space.
  - Walls closed under reflection (wedges of angle $\frac{\pi}{m}$, corners where some coordinates are positive, and these cut by a ball): images; between two parallel walls: images in a slab.
  - Simply connected plane domain with an explicit map to the disc or half-plane: conformal mapping.
  - Box or cylinder, $f = 0$, one type of condition on each face: separation of variables.
  - Box or disc, $u = 0$ on the boundary, $f$ not zero: eigenfunction expansion.
- **Step 4: if no line fits, decide first whether a solution exists.** For a bounded domain with continuous boundary values and $f$ bounded and locally Hölder continuous, check the regularity of each boundary point. If $f$ is only square integrable, or the coefficients vary, or there is a Neumann condition or a Robin condition $\partial_\nu u + \beta u = h$ with $\beta \ge 0$ on a bounded connected domain with smooth boundary, use weak solutions.
- **Step 5: if numbers are needed, choose a scheme.** The five-point scheme if the sides fit a grid; linear finite elements for polygons with slanted sides. First see how smooth the solution is up to the boundary, since the rate of convergence depends on it.
- **Step 6: check.** Put the result into the equation and the boundary condition; if it does not fit exactly, estimate the error by (2).
- **When it fails.** The list in step 3 is only an order in which to look for formulas. No fitting line does not mean no solution, and a fitting line does not mean a formula good for computation. Step 4 gives no values. Nonlinear equations and boundary integral methods are not covered.

Steps 2 and 6 rest on the following. Let $\Omega$ be bounded and let $\mathcal{X}$ be the set of real functions continuous on $\overline{\Omega}$ and $C^2$ in $\Omega$.

1. (Splitting) Let $v \in \mathcal{X}$. Then $u \in \mathcal{X}$ satisfies $-\operatorname{lap} u = f$ in $\Omega$ and $u = g$ on $\partial\Omega$ if and only if $u - v \in \mathcal{X}$ satisfies $-\operatorname{lap}(u - v) = f + \operatorname{lap} v$ in $\Omega$ and $u - v = g - v$ on $\partial\Omega$. In particular, (i) if $-\operatorname{lap} v = f$, then $u - v$ is harmonic with boundary values $g - v$; (ii) if $v = g$ on $\partial\Omega$, then $u - v$ vanishes on the boundary and has right-hand side $f + \operatorname{lap} v$.
2. (Error of an answer) Let $u, w \in \mathcal{X}$, $\eta, \varepsilon \ge 0$, $|u - w| \le \eta$ on $\partial\Omega$, $|\operatorname{lap} u - \operatorname{lap} w| \le \varepsilon$ in $\Omega$, and $\Omega \subseteq C(p, \rho)$ with $\rho > 0$. Then on $\overline{\Omega}$
   $$
   \begin{aligned}
   &|u(x) - w(x)| \\
   &\quad \le \eta + \frac{\varepsilon}{2n}\bigl(\rho^2 - \lVert x - p \rVert^2\bigr).
   \end{aligned}
   $$
:::

## 직관

방법의 이름부터 떠올리면 길을 잃기 쉽습니다. 문제에게 먼저 물어야 합니다. 여섯 가지를 묻습니다. 영역이 유계인가? 대칭이 있는가? 방정식의 오른쪽과 경계값 가운데 무엇이 $0$인가? 차원이 얼마인가? 자료가 얼마나 매끄러운가? 식이 필요한가, 수가 필요한가?

묻는 차례에도 까닭이 있습니다. 무한대의 조건이나 양립 조건은 해가 있는지와 하나인지를 가르므로, 놓치면 뒤의 계산이 모두 헛일이 됩니다. 나누기는 값이 쌉니다. 방정식이 선형이라서 특수해 하나만 빼면 오른쪽이나 경계값이 사라지고, 그러면 쓸 수 있는 방법이 늘어납니다. 변수분리는 오른쪽이 $0$일 때의 방법이고 고유함수 전개는 경계값이 $0$일 때의 방법이므로, 어느 쪽을 $0$으로 만들지가 곧 방법을 정합니다.

식을 찾는 목록은 답이 간단하게 나오는 것부터 적은 것입니다. 방사형이면 적분 두 번으로 끝나고, 구면의 다항식 자료는 유한 합입니다. 뒤로 갈수록 무한급수가 나옵니다. 목록이 끝나도 막다른 길은 아닙니다. 식이 없는 영역에서도 해가 있다는 정리와 수를 주는 계산법이 따로 있고, 둘은 서로 기댑니다. 있지도 않은 해를 계산하면 안 되고, 해가 얼마나 매끄러운지 모르면 계산의 오차를 믿을 수 없기 때문입니다.

마지막 단계는 어떤 방법을 썼든 같습니다. 답을 방정식과 경계 조건에 다시 넣습니다. 조금 어긋나도 괜찮습니다. 어긋난 크기를 (2)에 넣으면 참된 해와의 거리가 나옵니다. 급수를 끊은 것이나 경계값을 재다가 생긴 오차도 같은 식으로 다룹니다.

## 왜 올바른가

**(1).** $-\operatorname{lap}(u - v) = -\operatorname{lap} u + \operatorname{lap} v$이고 $\mathcal{X}$는 합과 차에 닫혀 있습니다. 두 방향 모두 $v$를 빼거나 더하면 됩니다. (i)과 (ii)는 $f + \operatorname{lap} v = 0$인 경우와 $g - v = 0$인 경우입니다.

**(2).** $u - w$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며 라플라시안의 크기가 $\varepsilon$ 이하입니다. [[dirichlet-problem-for-continuous-data|연속인 자료의 디리클레 문제]]의 (3)을 $u - w$와 $M = \varepsilon$에 쓰면 됩니다. 그 (3)에는 경계점이 정칙이라는 가정이 없습니다.

**첫째 단계.** 무한대의 조건마다 근거가 있습니다.

- 전체 공간: [[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]의 (2). $n \ge 3$이면 $0$으로 가는 해가 하나이고, $n = 2$이면 유계인 해가 있는 것은 정확히 $\int f = 0$일 때입니다. $f$는 국소적으로 횔더 연속이고 어떤 공 밖에서 $0$이라고 가정합니다.
- 반공간과 판: [[green-function-of-the-half-space|반공간의 그린 함수와 푸아송 핵]]의 (3), (5)와 [[images-in-a-slab|판 사이의 영상]]의 (5). 유계인 해는 많아야 하나입니다.
- 바깥: [[exterior-dirichlet-problem|바깥 문제와 용량]]의 (1)과 (5). 경계점이 모두 정칙이라고 가정합니다.
- 노이만 조건의 양립: [[boundary-value-problems-for-the-laplacian|경계 조건의 종류와 유일성]]의 (2). 거기의 방정식은 $\operatorname{lap} u = f$이므로 여기의 부호로는 연결 성분마다 $\int_V f + \int_{\partial V}g\,d\sigma = 0$입니다.
- $\mu$가 고윳값일 때: [[eigenfunction-expansion-for-the-poisson-equation|푸아송 방정식의 고유함수 전개]]의 (1)과 (4).

**셋째 단계.** 줄마다 쓸 진술과 조심할 것은 다음과 같습니다. 여기의 부호로 바꾸어 읽습니다.

| 문제 | 근거 | 조심할 것 |
|---|---|---|
| 전체 공간 | [[hoelder-continuous-data-for-the-poisson-equation\|횔더 연속인 자료와 푸아송 방정식]]의 (4), [[newtonian-potential-at-infinity\|무한대에서의 뉴턴 퍼텐셜]]의 (2) | $f$가 연속이기만 하면 해가 두 번 미분가능하지 않을 수 있다 |
| 거리만의 자료 | [[radial-poisson-equation\|방사형 푸아송 방정식과 뉴턴의 정리]]의 (1) | 중심이 영역에 들면 $c_1 = 0$ |
| 구면의 다항식 자료 | [[solid-harmonic-expansions\|입체 조화함수 전개]]의 (1)–(3) | $n = 3$일 때만. 바깥에서는 $0$으로 가는 해 |
| 공, 반공간의 경계값 | [[poisson-kernel-of-a-ball\|공의 푸아송 핵]]의 (2), [[green-function-of-the-half-space\|반공간의 그린 함수와 푸아송 핵]]의 (3) | 반공간에서는 유계라는 조건 |
| 반사로 닫히는 벽 | [[method-of-images\|영상법]]의 (1)–(3), (5)–(7), [[images-in-a-slab\|판 사이의 영상]]의 (1)–(4) | 반사한 점이 영역 안에 있으면 멈춘다 |
| 평면의 단일연결 영역 | [[conformal-mapping-method\|등각사상으로 푸는 방법]]의 (1)–(4) | $n \ge 3$에는 쓰지 못한다 |
| 상자와 원기둥, $f = 0$ | [[dirichlet-problem-on-a-box-by-series\|상자의 디리클레 문제와 급수]]의 (1)–(3), [[dirichlet-problem-in-a-cylinder\|원기둥의 디리클레 문제]]의 (1)–(4) | 면이 만나는 곳의 값 |
| 상자와 원판, 경계에서 $0$ | [[eigenfunction-expansion-for-the-poisson-equation\|푸아송 방정식의 고유함수 전개]]의 (3) | 느린 수렴([[rate-of-eigenfunction-expansions\|고유함수 전개의 수렴 속도]]의 (3)) |

**넷째 단계.** 정칙인 경계점만 있으면 연속인 자료의 디리클레 문제의 (2)가 해를 줍니다. 정칙이 아닌 점이 있어도 [[perron-method|페론의 방법]]의 (1)에 의해 $f = 0$일 때의 페론 해는 조화입니다. 약한 해의 근거는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (2)와 [[neumann-and-robin-problems-in-weak-form|매끄러운 영역의 노이만 문제와 로뱅 문제]]의 (1), (2)입니다. 디리클레 문제의 약한 해는 유계인 영역이면 되고 경계의 모양을 묻지 않습니다. 약한 해가 얼마나 매끄러운지는 따로 봅니다. 안쪽에서는 $f$가 유계이고 국소적으로 횔더 연속이면 두 번 연속미분가능하고([[interior-schauder-estimate|안쪽 샤우더 어림]]의 (2)), 경계까지의 매끄러움은 경계가 매끄러울 때 [[regularity-up-to-the-boundary|경계까지의 정칙성]]의 (1)과 (2)가 줍니다.

**다섯째 단계.** 5점 차분법의 오차가 간격의 제곱으로 눌린다는 [[error-of-the-five-point-scheme|5점 차분법의 오차]]의 (2)는 정사각형에서 넷째 도함수가 유계라고 가정합니다. 유한요소는 정사각형에서 $f$가 제곱적분가능하면 [[finite-element-error-for-the-poisson-equation|푸아송 방정식의 유한요소 오차]]의 (2), (3)의 빠르기를 가지고, 일반 다각형에서는 그 (5)에 의해 수렴한다는 것만 말할 수 있습니다.

## 예시와 반례

:::example[처음부터 끝까지: 공에서 오른쪽이 거리의 제곱일 때]
$\Omega = B(0, 1) \subseteq \mathbb{R}^3$에서 $-\operatorname{lap} u = \lVert x \rVert^2$이고 구면에서 $u = x_1x_2$인 문제를 풉니다.

첫째, 영역이 유계이고 디리클레 조건이므로 더 적을 것이 없습니다.

둘째, 오른쪽이 거리만의 함수이므로 특수해를 손으로 찾습니다. $v = \varphi(r)$로 두면 $(r^2\varphi')' = -r^4$이고 중심이 영역에 있으므로 $r^2\varphi' = -\frac{r^5}{5}$, $\varphi = -\frac{r^4}{20}$입니다. 곧 $v(x) = -\frac{1}{20}\lVert x \rVert^4$입니다. (1)의 (i)에 의해 $u - v$는 조화이고 경계값은 $x_1x_2 + \frac{1}{20}$입니다.

셋째, 삼차원의 공에서 경계값이 다항식입니다. $x_1x_2$와 상수는 이미 조화이므로 급수를 적을 것도 없이
$$
u(x) = x_1x_2 + \frac{1 - \lVert x \rVert^4}{20}
$$
입니다. 식을 찾았으므로 넷째와 다섯째 단계는 건너뜁니다.

여섯째, 확인합니다. 삼차원에서 $\operatorname{lap}\lVert x \rVert^4 = 20\lVert x \rVert^2$이므로 $-\operatorname{lap} u = \lVert x \rVert^2$이고, $\lVert x \rVert = 1$이면 $u = x_1x_2$입니다. 중심의 값은 $\frac{1}{20}$입니다.
:::

:::example[같은 정사각형, 세 가지 자료]
$Q = (0, 1)^2$에서 자료만 바꾸어 봅시다.

- $-\operatorname{lap} u = 2$이고 경계값이 $x(1 - x)$입니다. 둘째 단계에서 $v = x(1 - x)$를 떠올리면 $-\operatorname{lap} v = 2$이고 경계값도 맞습니다. 답은 $u = x(1 - x)$이고 셋째 단계까지 가지 않습니다.
- $-\operatorname{lap} u = 2$이고 경계값이 $0$입니다. 같은 $v$를 빼면 $f$가 사라지고 아랫변과 윗변의 경계값 $-x(1 - x)$가 남습니다. 변수분리의 문제입니다. 빼지 않으면 고유함수 전개의 문제이고 겹급수가 나옵니다.
- $f$를 격자점에서 잰 값만 압니다. 식을 찾는 단계가 모두 뜻을 잃고 다섯째 단계로 갑니다.

영역이 같아도 자료가 방법을 바꿉니다.
:::

:::example[자료의 오차가 답에 주는 영향]
정사각형 $Q = (0, 1)^2$에서 경계의 온도를 $0.01$ 안의 오차로 재고, 오른쪽 $f$를 $0.1$ 안의 오차로 안다고 합시다. 참된 해와 잰 자료로 푼 해가 모두 $\mathcal{X}$에 들면 (2)를 $n = 2$, $p = (\frac{1}{2}, \frac{1}{2})$, $\rho^2 = \frac{1}{2}$, $\eta = 0.01$, $\varepsilon = 0.1$로 씁니다. 모든 점에서 두 해의 차는
$$
0.01 + \frac{0.1}{4} \cdot \frac{1}{2} = 0.0225
$$
이하입니다. 해의 식을 몰라도 되고, 어떤 방법으로 풀었는지도 상관없습니다.
:::

:::counterexample[첫째 단계를 건너뛴 노이만 문제]
$B(0, 1) \subseteq \mathbb{R}^2$에서 $-\operatorname{lap} u = 1$이고 경계에서 $\partial_\nu u = 0$인 문제를 생각합시다. 셋째 단계로 곧장 가면 자료가 거리만의 함수이므로 방사형으로 보입니다. $(r\varphi')' = -r$에서 $\varphi'(r) = -\frac{r}{2}$가 나오고 $\varphi'(1) = -\frac{1}{2}$입니다. 경계 조건 $0$과 맞출 상수가 없습니다.

계산이 틀린 것이 아닙니다. $\int f + \int_{\partial\Omega}0\,d\sigma = \pi \ne 0$이므로 해가 없습니다. 첫째 단계에서 적분 하나로 알 수 있었습니다. 안에서 열이 계속 생기는데 벽으로 빠져나갈 길이 없다는 뜻입니다.
:::

:::counterexample[목록에 맞는 줄이 없는데 해는 있는 영역]
ㄱ자 영역 $(-1, 1)^2 - \{x : x_1 \ge 0,\ x_2 \le 0\}$에서 $-\operatorname{lap} u = 1$, 경계에서 $u = 0$인 문제는 셋째 단계의 어느 줄에도 맞지 않습니다. 상자가 아니고 벽이 반사로 닫히지 않으며, 원판으로 보내는 사상을 이 강의에서 식으로 적은 적도 없습니다. 그래도 넷째 단계에서 여집합이 볼록집합들의 합이라는 것만 보면 해가 정확히 하나 있습니다. "식을 찾지 못했다"와 "해가 없다"는 다른 말입니다.
:::

## 확인 질문

:::check[$\mathbb{R}^3$ 전체에서 $B(0, 1)$ 안은 $f = 1$, 밖은 $f = 0$ 인 문제는 어느 줄에서 시작하나요?]
$f$가 구면에서 뛰므로 $\mathbb{R}^3$에서 두 번 연속미분가능한 해는 없습니다. 그런 함수의 라플라시안은 연속이기 때문입니다. 뉴턴 퍼텐셜은 그래도 연속미분가능합니다([[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 (1)). 값을 구하려면 거리만의 자료이므로 방사형으로 풀고, 구면 $\lVert x \rVert = 1$에서 영역을 나누어 $\varphi$와 $\varphi'$을 맞춥니다.
:::

:::check[공에서 $f \ne 0$ 이고 경계값도 $0$ 이 아니면 첫 걸음은 무엇인가요?]
(1)로 둘 중 하나를 없앱니다. $f$의 특수해를 손으로 찾을 수 있으면 (i)로 $f$를 없애고 푸아송 핵이나 입체 조화함수로 갑니다. 특수해가 보이지 않으면 $f$의 뉴턴 퍼텐셜을 특수해로 써도 됩니다. $f$가 유계이고 국소적으로 횔더 연속이면 됩니다.
:::

:::check[(2)에서 $u$ 와 $w$ 의 경계값이 같고 라플라시안의 차가 $\varepsilon$ 이하이면, 영역이 얇은 판 모양일 때 어림이 쓸모없이 커지지 않나요?]
(2)의 $\rho$는 영역을 담는 공의 반지름이므로 길쭉한 영역에서는 어림이 참된 차보다 훨씬 클 수 있습니다. 틀린 부등식은 아닙니다. 판의 두께가 $d$이고 $0 < x_1 < d$이면 공 대신 $\frac{\varepsilon}{2}x_1(d - x_1)$과 견주어 $\frac{\varepsilon d^2}{8}$ 이하라는 더 나은 어림을 같은 최대 원리로 얻습니다.
:::

---
title: 열방정식을 푸는 방법 고르기
title_en: Choosing a Method for the Heat Equation
aliases: [열방정식 풀이법의 선택, 열방정식의 풀이 전략, how to choose a method for the heat equation]
kind: method
field: partial-differential-equations
msc: ["35K05", "35K20", "35A25"]
level: grad
summary: "열방정식 문제를 받았을 때 영역과 자료와 묻는 것을 보고 방법을 고르는 차례와 표이다. 자료를 나누고 정상해를 빼고 대칭으로 변수를 줄인 뒤 시각을 길이의 제곱과 견준다. 이 차례를 받치는 네 사실, 곧 겹치기, 정상해 빼기, 후보의 오차 재기, 대칭의 이어받기를 증명한다."
requires: [heat-equation-in-n-variables, maximum-principle-for-parabolic-equations, uniqueness-for-the-heat-equation-on-rn, orthogonal-matrix, interior-and-closure, initial-value-problem-on-rn, error-function-and-step-data, similarity-method-for-the-heat-equation, fourier-method-for-the-heat-equation, inhomogeneous-heat-equation-on-rn, image-method-for-the-heat-equation, laplace-transform-method, boundary-temperature-on-a-half-line, robin-condition-on-a-half-line, separation-on-boxes-discs-and-balls, heat-problem-with-source-and-boundary-data, dirichlet-heat-problem-on-a-domain, neumann-heat-flow-on-a-domain, semidiscrete-finite-elements-for-the-heat-equation, theta-scheme-for-the-heat-equation, existence-of-weak-parabolic-solutions, galerkin-method-for-parabolic-problems, energy-method-for-the-heat-equation, comparison-for-semilinear-heat-equations, regularized-backward-heat-problem]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.2절 The heat equation on a finite interval, 식 (739), (740)과 그 뒤의 문단 (pp.208–209), 10.4 The finite Fourier transform 의 경계 자료를 빼는 방법 (pp.158–160)"
    checked: original
    note: "가져온 것은 같은 해의 두 꼴 가운데 시각이 작으면 영상의 합을, 크면 사인 급수를 고른다는 생각(단계 4)과, 시각에 따르지 않는 자료는 정상해로 먼저 뺀다는 생각(단계 2)이다. 나머지 절차와 표는 이 강의의 항목들을 모은 것이고, (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. $\partial_tu = \operatorname{lap} u + F$의 해와 포물 경계는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 폐포 $\overline{\Omega}$는 [[interior-and-closure|내부와 폐포]]의 것이다. 확산계수가 $\kappa$이면 그 항목의 (3)으로 먼저 $1$로 맞춘다.

**쓸 수 있는 때.** 열방정식의 문제가 영역, 처음 온도, 경계 조건, 열원으로 주어졌고 어느 방법부터 해 볼지 정하려고 할 때이다.

**절차.**

- (단계 1) 영역의 모양, 경계 조건의 종류, 묻는 것을 적는다. 묻는 것은 해의 식, 몇 점에서의 값, 크기나 부호, 처음 상태 가운데 무엇인가.
- (단계 2) 자료를 나눈다. 시각에 따르지 않는 열원과 경계 온도는 정상해로 빼고((2)), 남은 것을 처음 온도만 있는 문제와 열원만 있는 문제로 쪼갠다((1)). 유계 영역에서 시각에 따라 변하는 경계 온도와 열원은 [[heat-problem-with-source-and-boundary-data|열원과 변하는 경계 온도]]의 절차를 따른다.
- (단계 3) 자료가 지키는 대칭을 찾아 변수의 수를 줄인다((4)).
- (단계 4) 경계가 있으면 시각을 길이의 제곱과 견준다. 마주 보는 벽의 거리가 $\ell$이고 $\kappa t$가 $0.1\ell^2$보다 작으면 벽을 하나씩 다루는 영상법이, $0.2\ell^2$보다 크면 고유함수의 급수가 적은 항으로 끝난다.
- (단계 5) 아래의 표에서 방법을 고른다.
- (단계 6) 얻은 식을 후보로 보고 방정식과 자료에서 얼마나 어긋나는지를 재어, 참해와의 차를 어림한다((3)).

| 영역과 방정식 | 자료나 물음 | 먼저 볼 방법 |
|---|---|---|
| $\mathbb{R}^n$ | 처음 온도만 있다 | 열핵 적분([[initial-value-problem-on-rn\|ℝⁿ 의 초깃값 문제와 매끄러워짐]]), 자료의 변환을 알면 [[fourier-method-for-the-heat-equation\|푸리에 변환법]] |
| $\mathbb{R}^n$ | 열원이 있다 | [[inhomogeneous-heat-equation-on-rn\|ℝⁿ 의 뒤아멜 원리]] |
| 늘여도 그대로인 영역 | 늘이면 상수배가 되는 자료 | [[similarity-method-for-the-heat-equation\|닮음해의 방법]] |
| 반공간, 수직인 벽의 구석 | 벽의 온도가 $0$이거나 벽이 막혀 있다 | [[image-method-for-the-heat-equation\|열방정식의 영상법]] |
| 반직선 | 끝의 온도가 시각에 따라 변한다 | [[laplace-transform-method\|라플라스 변환법]], [[boundary-temperature-on-a-half-line\|끝 온도가 변하는 반직선]] |
| 반직선 | 로뱅 조건 | [[robin-condition-on-a-half-line\|로뱅 조건의 반직선]]의 핵 |
| 구간, 상자, 원판, 공 | 경계 온도가 $0$이다 | 긴 시간에는 [[separation-on-boxes-discs-and-balls\|상자·원판·공의 변수분리]], 구간과 상자의 짧은 시간에는 영상법 |
| 그 밖의 유계 영역 | 해의 성질이나 값 | 성질은 고유함수 전개([[dirichlet-heat-problem-on-a-domain\|유계 영역의 디리클레 문제]], [[neumann-heat-flow-on-a-domain\|노이만 조건의 열흐름]]), 값은 차분법이나 유한요소([[theta-scheme-for-the-heat-equation\|열방정식의 θ-방법]], [[semidiscrete-finite-elements-for-the-heat-equation\|열방정식의 유한요소법]]) |
| 계수가 자리에 따라 변하거나 끊긴다 | 해의 존재와 값 | [[existence-of-weak-parabolic-solutions\|약해의 존재와 에너지 어림]], [[galerkin-method-for-parabolic-problems\|포물형 문제의 갤러킨 방법]] |
| 어느 영역이나, 반응항이 있어도 | 부호, 크기, 줄어드는 빠르기 | [[maximum-principle-for-parabolic-equations\|포물형 방정식의 약한 최대 원리]], [[comparison-for-semilinear-heat-equations\|반응항이 있는 방정식의 비교 원리]], [[energy-method-for-the-heat-equation\|열방정식의 에너지 방법]] |
| 유계 영역 | 나중 온도에서 앞의 온도를 되찾기 | 선험 한계를 정하고 [[regularized-backward-heat-problem\|거꾸로 푸는 문제의 정칙화]] |

**안 되는 때.** 방정식이 선형이 아니면 단계 2의 나누기를 할 수 없다. 벽이 막혀 있고 열원이 계속 열을 넣으면 정상해가 없어 (2)를 그대로 쓸 수 없다. 표는 처음 해 볼 방법을 알려 줄 뿐이고, 그 방법의 가정은 각 항목에서 확인해야 한다.

이 차례는 다음 사실에 기댄다.

1. (**겹치기**) $G \subseteq \mathbb{R}^{n+1}$이 열린집합, $m$이 자연수이고 $1 \le i \le m$마다 $u_i$가 $G$에서 $\partial_tu_i = \operatorname{lap} u_i + F_i$의 해이며 $c_i$가 실수이면, $\sum_ic_iu_i$는 $G$에서 열원이 $\sum_ic_iF_i$인 방정식의 해이다.
2. (**정상해 빼기**) $\Omega \subseteq \mathbb{R}^n$이 열린집합, $I$가 열린구간이고, $h : \Omega \to \mathbb{R}$가 두 번 연속미분가능하며 $F_0 = -\operatorname{lap} h$라 하자. $F_1 : \Omega \times I \to \mathbb{R}$가 함수이면, $\Omega \times I$에서 $u$가 $\partial_tu = \operatorname{lap} u + F_0 + F_1$의 해인 것은 정확히 $u - h$가 $\partial_tz = \operatorname{lap} z + F_1$의 해일 때이다.
3. (**후보의 오차**) $T > 0$, $\beta \ge 0$, $M \ge 0$이라 하자.
   - (i) $\Omega \subseteq \mathbb{R}^n$이 공집합이 아닌 유계 열린집합이고, $u, v : \overline{\Omega} \times [0, T] \to \mathbb{R}$가 연속이며 $\Omega \times (0, T)$에서 각각 열원이 $F$, $F + R$인 방정식의 해라 하자. 포물 경계에서 $|v - u| \le \beta$이고 $\Omega \times (0, T)$에서 $|R| \le M$이면, $\overline{\Omega} \times [0, T]$에서 $|v(x, t) - u(x, t)| \le \beta + Mt$이다.
   - (ii) $u, v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이고 $\mathbb{R}^n \times (0, T)$에서 각각 열원이 $F$, $F + R$인 방정식의 해이며, $0$ 이상인 실수 $A$, $a$로 모든 점에서 $|u|, |v| \le A\exp(a\lVert x \rVert^2)$이라 하자. 모든 $x$에서 $|v(x, 0) - u(x, 0)| \le \beta$이고 $|R| \le M$이면, $|v(x, t) - u(x, t)| \le \beta + Mt$이다.
4. (**대칭은 이어진다**) $S(x) = Qx + p$이고 $Q$는 [[orthogonal-matrix|직교행렬]], $p \in \mathbb{R}^n$이라 하자. $\Omega \subseteq \mathbb{R}^n$은 $S(\Omega) = \Omega$인 공집합이 아닌 열린집합이고, $u$는 $\Omega \times (0, T)$에서 열원이 $F$인 방정식의 해이며, 거기서 $F(Sx, t) = F(x, t)$라 하자. 다음 둘 가운데 하나가 성립하면 $u$의 정의역 전체에서 $u(Sx, t) = u(x, t)$이다.
   - (i) $\Omega$가 유계이고, $u$가 $\overline{\Omega} \times [0, T]$에서 연속이며, 포물 경계에서 $u(Sx, t) = u(x, t)$이다.
   - (ii) $\Omega = \mathbb{R}^n$이고, $u$가 $\mathbb{R}^n \times [0, T]$에서 연속이며 $0$ 이상인 실수 $A$, $a$로 $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$이고, 모든 $x$에서 $u(Sx, 0) = u(x, 0)$이다.
:::

:::english
Let $n$ be a positive integer and write points of $\mathbb{R}^{n+1}$ as $(x, t)$. Solutions of $\partial_tu = \operatorname{lap} u + F$ and the parabolic boundary are those of the entry on the heat equation in $\mathbb{R}^n$. If the diffusivity is $\kappa$, first scale it to $1$ by (3) of that entry.

**When it applies.** A problem for the heat equation is given by a domain, an initial temperature, boundary conditions and a source, and one has to decide which method to try first.

**Procedure.**

- (Step 1) Write down the shape of the domain, the kind of boundary condition and what is asked: a formula for the solution, its values at a few points, its size or sign, or the initial state.
- (Step 2) Split the data. Remove a source and boundary temperatures that do not depend on time by a steady solution ((2)), and split the rest into a problem with initial temperature only and a problem with a source only ((1)). On a bounded domain, boundary temperatures and sources varying in time are handled by the procedure of the entry on sources and varying boundary data.
- (Step 3) Find the symmetries of the data and reduce the number of variables ((4)).
- (Step 4) If there is a boundary, compare the time with the square of the length. When facing walls are at distance $\ell$, the method of images, which treats the walls one at a time, needs few terms if $\kappa t$ is less than $0.1\ell^2$, and the eigenfunction series does if it is more than $0.2\ell^2$.
- (Step 5) Choose a method from the table below.
- (Step 6) Regard the formula obtained as a candidate, measure by how much it fails the equation and the data, and so estimate its difference from the true solution ((3)).

| Domain and equation | Data or question | Method to try first |
|---|---|---|
| $\mathbb{R}^n$ | initial temperature only | heat-kernel integral; the Fourier transform method if the transform of the data is known |
| $\mathbb{R}^n$ | a source | Duhamel's principle on $\mathbb{R}^n$ |
| a domain unchanged by scaling | data multiplied by a constant under scaling | the similarity method |
| a half-space, a corner with perpendicular walls | walls at temperature $0$ or insulated | the method of images |
| a half-line | end temperature varying in time | the Laplace transform method; the half-line with varying end temperature |
| a half-line | Robin condition | the kernel for the half-line with a Robin condition |
| an interval, box, disc or ball | boundary temperature $0$ | for long times separation of variables; for short times, on an interval or a box, images |
| other bounded domains | properties or values of the solution | for properties, eigenfunction expansion (Dirichlet problem, Neumann heat flow); for values, difference schemes or finite elements |
| coefficients varying in space or discontinuous | existence and values of the solution | existence of weak solutions and energy estimates; the Galerkin method |
| any domain, possibly with a reaction term | sign, size, rate of decay | maximum principle, comparison for equations with a reaction term, energy method |
| a bounded domain | recovering an earlier temperature from a later one | fix an a priori bound and regularize the backward problem |

**When it fails.** If the equation is not linear, the splitting of Step 2 is impossible. If the walls are insulated and a source keeps supplying heat, there is no steady solution and (2) cannot be used as it stands. The table only says which method to try first; the hypotheses of that method must be checked in its own entry.

The procedure rests on the following facts.

1. (Superposition) Let $G \subseteq \mathbb{R}^{n+1}$ be open, $m$ a positive integer, and for $1 \le i \le m$ let $u_i$ solve $\partial_tu_i = \operatorname{lap} u_i + F_i$ on $G$ and let $c_i$ be a real number. Then $\sum_ic_iu_i$ solves the equation with source $\sum_ic_iF_i$ on $G$.
2. (Subtracting a steady solution) Let $\Omega \subseteq \mathbb{R}^n$ be open, $I$ an open interval, $h : \Omega \to \mathbb{R}$ twice continuously differentiable, and $F_0 = -\operatorname{lap} h$. For a function $F_1 : \Omega \times I \to \mathbb{R}$, $u$ solves $\partial_tu = \operatorname{lap} u + F_0 + F_1$ on $\Omega \times I$ if and only if $u - h$ solves $\partial_tz = \operatorname{lap} z + F_1$.
3. (Error of a candidate) Let $T > 0$, $\beta \ge 0$ and $M \ge 0$.
   - (i) Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set and let $u, v : \overline{\Omega} \times [0, T] \to \mathbb{R}$ be continuous and solve, on $\Omega \times (0, T)$, the equations with sources $F$ and $F + R$ respectively. If $|v - u| \le \beta$ on the parabolic boundary and $|R| \le M$ on $\Omega \times (0, T)$, then $|v(x, t) - u(x, t)| \le \beta + Mt$ on $\overline{\Omega} \times [0, T]$.
   - (ii) Let $u, v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be continuous and solve, on $\mathbb{R}^n \times (0, T)$, the equations with sources $F$ and $F + R$ respectively, and let $|u|, |v| \le A\exp(a\lVert x \rVert^2)$ everywhere with nonnegative real $A$, $a$. If $|v(x, 0) - u(x, 0)| \le \beta$ for all $x$ and $|R| \le M$, then $|v(x, t) - u(x, t)| \le \beta + Mt$.
4. (Symmetry is inherited) Let $S(x) = Qx + p$ with $Q$ an orthogonal matrix and $p \in \mathbb{R}^n$. Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty open set with $S(\Omega) = \Omega$, let $u$ solve the equation with source $F$ on $\Omega \times (0, T)$, and let $F(Sx, t) = F(x, t)$ there. If one of the following holds, then $u(Sx, t) = u(x, t)$ on the whole domain of $u$.
   - (i) $\Omega$ is bounded, $u$ is continuous on $\overline{\Omega} \times [0, T]$, and $u(Sx, t) = u(x, t)$ on the parabolic boundary.
   - (ii) $\Omega = \mathbb{R}^n$, $u$ is continuous on $\mathbb{R}^n \times [0, T]$ with $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$ for some nonnegative real $A$, $a$, and $u(Sx, 0) = u(x, 0)$ for all $x$.
:::

## 직관

방법마다 지워 주는 어려움이 다릅니다. 푸리에 변환과 고유함수 전개는 공간의 미분을 곱셈으로 바꾸고, 라플라스 변환은 시각의 미분을 곱셈으로 바꿉니다. 영상법은 벽을 지우고, 닮음해는 변수 하나를 지웁니다. 그래서 먼저 문제에서 가장 성가신 것이 무엇인지 보아야 합니다. 벽인지, 변하는 끝의 온도인지, 열원인지에 따라 집어 들 도구가 달라집니다.

나누기가 먼저인 까닭은 도구마다 견디는 자료가 다르기 때문입니다. 끝의 온도가 $1$인 막대를 곧바로 사인 급수로 펼치려고 하면 항마다 끝의 온도가 $0$이라 끝의 값을 맞출 수 없습니다. 정상해 하나를 빼면 끝의 온도가 $0$인 문제만 남습니다.

시각을 길이의 제곱과 견주는 것은 열이 시간 $t$ 동안 $\sqrt{\kappa t}$쯤 퍼지기 때문입니다. 이 거리가 벽 사이의 거리보다 훨씬 짧으면 벽이 하나뿐인 문제와 다름이 없고, 비슷해지면 막대 전체의 온도가 몇 개의 모양으로 정리됩니다.

마지막의 점검은 방법을 가리지 않습니다. 어떤 형식적인 계산으로 얻은 식이든, 방정식과 자료에서 어긋난 만큼만 답에서 벗어납니다. 그래서 중간의 계산이 엄밀하지 않았더라도 마지막에 넣어 보면 됩니다. 다만 전체 공간에서는 크기의 조건을 함께 확인해야 합니다.

## 왜 올바른가

**(1)과 (2).** 편미분이 선형이므로 (1)은 해의 뜻에서 바로 나옵니다. (2)에서 $h$를 시각에 따르지 않는 함수로 보면 $\partial_th = 0 = \operatorname{lap} h + F_0$이므로 $h$는 열원이 $F_0$인 방정식의 해입니다. (1)을 $u - h$와 $(u - h) + h$에 쓰면 두 방향을 모두 얻습니다.

**(3).** (i) $v - u$는 연속이고 (1)에 의해 열원이 $R$인 방정식의 해입니다. 포물 경계에서 $|v - u| \le \beta$이므로 [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (4)를 씁니다.

(ii) $w(x, t) = v(x, t) - u(x, t) - Mt$라 합시다. $\mathbb{R}^n \times (0, T)$에서 $\partial_tw - \operatorname{lap} w = R - M \le 0$이고, $w \le 2A\exp(a\lVert x \rVert^2)$이며 $w(x, 0) \le \beta$입니다. [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (1)에 의해 $w \le \beta$입니다. $u$와 $v$를 바꾸면 반대쪽 부등식입니다.

**(4).** $v(x, t) = u(Sx, t)$로 둡니다. ℝⁿ 의 열방정식의 (2)의 (i)에 의해 $v$는 $\Omega \times (0, T)$에서 열원이 $F(Sx, t) = F(x, t)$인 방정식의 해입니다.

(i) $S$는 $\mathbb{R}^n$에서 자기 자신으로 가는 연속인 일대일 대응이고 역도 연속이며 $S(\Omega) = \Omega$이므로 $S(\overline{\Omega}) = \overline{\Omega}$, $S(\partial\Omega) = \partial\Omega$입니다. 그래서 $v$는 $\overline{\Omega} \times [0, T]$에서 연속이고, 가정에 의해 포물 경계에서 $v = u$입니다. (3)의 (i)을 $R = 0$, $\beta = M = 0$으로 쓰면 $v = u$입니다.

(ii) $\lVert Sx \rVert^2 \le 2\lVert x \rVert^2 + 2\lVert p \rVert^2$이므로 $|v(x, t)| \le Ae^{2a\lVert p \rVert^2}\exp(2a\lVert x \rVert^2)$입니다. $u$도 같은 상한을 가지므로 (3)의 (ii)를 $R = 0$, $\beta = M = 0$으로 쓰면 $v = u$입니다.

## 예시와 반례

:::example[절차대로 풀기: 한 평면에서 가장 뜨거운 공간]
$\mathbb{R}^3$의 처음 온도가 $f(x) = e^{-|x_1|}$일 때 $t = 1$에서 평면 $x_1 = 0$의 온도를 구합니다.

단계 1. 영역은 전체 공간이고 열원이 없으며, 묻는 것은 값입니다. 단계 2에서 나눌 것은 없습니다.

단계 3. $f$는 $x_2$, $x_3$의 방향으로 옮겨도 그대로이므로 (4)의 (ii)에 의해 유계인 해도 그렇습니다. 곧 $u(x, t) = U(x_1, t)$이고 $U$는 처음 온도가 $e^{-|y|}$인 직선의 해입니다.

단계 4는 경계가 없어 지나갑니다. 단계 5. 표의 첫 줄은 열핵 적분입니다. $\operatorname{erfc}$는 [[error-function-and-step-data|오차함수와 계단 자료]]의 것입니다. $y > 0$인 쪽에서 지수를 완전제곱으로 고치면
$$
\begin{aligned}
&\int_0^\infty \mathsf{K}_{4\pi t}(x_1 - y)e^{-y}\,dy \\
&\quad = \frac{1}{2}e^{t - x_1}\operatorname{erfc}\Bigl(\sqrt{t} - \frac{x_1}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
이고, $y < 0$인 쪽은 $x_1$을 $-x_1$로 바꾼 것입니다. 더하면
$$
\begin{aligned}
&U(x_1, t) \\
&\ = \frac{1}{2}e^{t - x_1}\operatorname{erfc}\Bigl(\sqrt{t} - \frac{x_1}{2\sqrt{t}}\Bigr) \\
&\quad + \frac{1}{2}e^{t + x_1}\operatorname{erfc}\Bigl(\sqrt{t} + \frac{x_1}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
입니다. 따라서 $U(0, t) = e^t\operatorname{erfc}(\sqrt{t})$이고 $U(0, 1) = e\operatorname{erfc}(1) \approx 0.4276$입니다.

단계 6. 이 식은 유계인 연속함수의 열핵 적분이므로 방정식과 처음 값을 만족하는 유계인 해입니다. 계산이 맞는지는 쉬운 경우로 봅니다. $t \to 0+$이면 $U(0, t) \to 1 = f(0)$입니다.
:::

:::example[정상해와 겹치기로 세 조각으로 나누기]
길이 $1$인 막대에 열원 $\sin\pi x$가 있고, 끝의 온도는 $u(0, t) = 0$, $u(1, t) = 1$, 처음 온도는 $x + \sin 2\pi x$입니다.

열원과 끝의 온도가 시각에 따르지 않으므로 정상해부터 구합니다. $-h'' = \sin\pi x$, $h(0) = 0$, $h(1) = 1$에서 $h(x) = x + \frac{1}{\pi^2}\sin\pi x$입니다. (2)에 의해 $z = u - h$는 열원이 없고 끝에서 $0$이며 처음 값이 $\sin 2\pi x - \frac{1}{\pi^2}\sin\pi x$입니다. 처음 값이 벌써 고유함수 두 개의 일차결합이므로 (1)에 의해 저마다 $e^{-4\pi^2t}$과 $e^{-\pi^2t}$을 곱하면 됩니다.
$$
\begin{aligned}
u(x, t) &= x + \frac{1 - e^{-\pi^2t}}{\pi^2}\sin\pi x \\
&\quad + e^{-4\pi^2t}\sin 2\pi x
\end{aligned}
$$
입니다. 적분을 한 번도 계산하지 않았습니다.
:::

:::example[작은 비선형항을 버려도 되는지 재기]
유계 영역 $\Omega$에서 $v$가 $\partial_tv = \operatorname{lap} v + \frac{1}{100}\sin v$의 해이고, $u$가 포물 경계에서 $v$와 같은 열방정식의 해라 합시다. 둘 다 $\overline{\Omega} \times [0, T]$에서 연속입니다. $v$를 열방정식의 후보로 보면 $R = \frac{1}{100}\sin v$이고 $|R| \le \frac{1}{100}$이므로, (3)의 (i)에 의해
$$
|v(x, t) - u(x, t)| \le \frac{t}{100}
$$
입니다. 비선형 방정식을 풀지 않고도 $t \le 1$이면 열방정식의 해로 $0.01$ 안에서 맞는다는 것을 압니다.
:::

:::counterexample[벽이 막힌 막대에서 정상해를 찾으려 할 때]
구간 $(0, 1)$의 두 끝에서 열이 드나들지 않고 열원이 $F = 1$, 처음 온도가 $0$이라 합시다. 정상해 $h$가 있으면 $h'' = -1$이므로 $h'(1) - h'(0) = -1$입니다. 그런데 두 끝의 조건은 $h'(0) = h'(1) = 0$이므로 그런 $h$는 없습니다.

실제의 해는 $u(x, t) = t$입니다. 들어온 열이 빠져나갈 곳이 없어 온도가 계속 오릅니다. 이럴 때는 열원의 평균이 만드는 $t$의 일차식을 먼저 떼어 내고, 평균이 $0$인 나머지 열원에 대해 정상해를 찾습니다.
:::

:::counterexample[비선형 방정식에서 해를 더할 때]
$t < 1$에서 $u(x, t) = \frac{1}{1 - t}$은 $\partial_tu = \operatorname{lap} u + u^2$의 해입니다. 그러나 $2u$를 넣으면 왼쪽은 $\frac{2}{(1 - t)^2}$이고 오른쪽은 $\frac{4}{(1 - t)^2}$입니다. 해에 상수를 곱하는 것조차 할 수 없으므로 자료를 나누어 따로 푸는 일은 뜻이 없습니다. 이때에는 표의 비교 원리부터 봅니다.
:::

## 확인 질문

:::check[반지름이 $1$인 반원판 $\{x_1^2 + x_2^2 < 1,\ x_2 > 0\}$에서 경계 온도가 $0$이고 처음 온도 $f$가 연속이며 경계에서 $0$이다. 어떤 방법을 어떤 차례로 쓰겠는가?]
평평한 벽 $x_2 = 0$은 영상으로 지웁니다. $f$를 $x_2$에 대해 홀함수가 되게 원판 전체로 늘이면 연속이고 원 위에서 $0$이므로, 원판의 고유함수로 펼쳐 해 $\tilde{u}$를 구할 수 있습니다. $-\tilde{u}(x_1, -x_2, t)$도 같은 문제의 해이므로 유일성에 의해 $\tilde{u}$와 같고, 따라서 $\tilde{u}$는 $x_2 = 0$에서 $0$입니다. 이것을 반원판으로 제한한 것이 답입니다.
:::

:::check[길이가 $2$이고 확산계수가 $\frac{1}{10}$인 막대의 두 끝이 $0$으로 지켜진다. $t = 1$에서의 온도를 몇 항으로 계산하려면 영상의 합과 사인 급수 가운데 어느 쪽이 나은가?]
$\kappa t = 0.1$, $\ell^2 = 4$이므로 $\frac{\kappa t}{\ell^2} = 0.025$입니다. 단계 4에 의해 영상 쪽입니다. 급수의 $k$째 항에는 $e^{-k^2\pi^2 \cdot 0.025}$이 곱해져 $k = 5$에서도 약 $0.002$가 남습니다. 한편 열원 $y$의 영상 가운데 $-y$와 $2\ell - y$의 둘만 남기면 나머지 영상은 막대의 모든 점에서 $\ell$ 이상 떨어져 있으므로, 버린 몫에는 저마다 $e^{-\ell^2/(4\kappa t)} = e^{-10} \approx 0.00005$보다 크지 않은 수가 곱해집니다.
:::

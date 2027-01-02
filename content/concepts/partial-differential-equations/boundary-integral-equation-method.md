---
title: 경계적분방정식의 방법
title_en: The Boundary Integral Equation Method
aliases: [경계적분법, 경계요소법의 출발점, 직접 방법과 간접 방법, 산란 문제의 적분방정식, boundary integral method, direct and indirect boundary integral equations, boundary element method]
kind: method
field: partial-differential-equations
msc: ["65N38", "35J05", "35P25", "45B05"]
level: grad
summary: "균질한 바깥 공간의 산란 문제를 장애물의 곡면 위의 적분방정식으로 바꾸어 푸는 절차이다. 퍼텐셜의 꼴을 고르고, 점프의 부호를 확인하고, 결합 상수를 정하고, 유한 개의 미지수로 줄이는 단계와, 줄인 방정식의 해가 얼마나 가까운지의 어림을 함께 적는다."
requires: [combined-field-integral-equation, spurious-resonances-of-boundary-integral-equations, single-layer-potential, double-layer-potential, normal-derivatives-of-layer-potentials, helmholtz-representation-formula, radiation-condition, weakly-singular-integrals-on-a-smooth-surface, smooth-bump-functions, invertible-operators-and-neumann-series, compact-operator, plane-wave-expansion, addition-theorem-for-spherical-harmonics, spherical-hankel-functions]
sources:
  - ref: betcke-et-al-combined-potential-operators
    loc: "1절 pp.1–2, 식 (1.1)–(1.8)(간접 방정식과 직접 방정식); 2.7절 p.15(결합 상수의 선택)"
    checked: original
    note: "출처의 작용소와 오른쪽은 이 항목의 것의 2 배이다. (1)의 (ii)의 셋째 방정식은 식 (1.8)을 2 로 나눈 것이다. 출처는 결합 상수를 작은 k 를 빼고 k 에 비례하게 잡으라는 문헌의 권고를 정리하고, 삼차원에서 η = max(1/(2R₀), k) 를 그 예로 든다(출처의 R₀ 은 경계의 점의 원점에서의 거리의 상한이다). 이 항목은 경계요소의 수렴 속도를 다루지 않는다."
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "2절 정리 2.3 pp.7–8"
    checked: original
    note: "간접 방정식이 풀린다는 정리이다. 기본해의 부호가 이 항목과 반대이다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "2절 p.2"
    checked: original
    note: "경계적분방정식은 미지수의 차원을 하나 줄이지만 계수가 자리마다 다르면 그대로 쓸 수 없다고 적는다. '쓸 수 있는 때'와 '안 되는 때'의 설명을 견주었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D \subseteq \mathbb{R}^3$은 경계가 매끄러운 유계 열린집합이고 $E = \mathbb{R}^3 - \overline{D}$는 연결이며, $\nu$는 $D$의 바깥쪽 단위법벡터, $k > 0$, $\eta \ne 0$은 실수이다. $\Phi_k$, $\operatorname{SL}_k$, $\operatorname{Sl}_k$는 [[single-layer-potential|단일층 퍼텐셜]], $\operatorname{DL}_k$, $\operatorname{Dl}_k$는 [[double-layer-potential|이중층 퍼텐셜]], $\operatorname{Dl}^\ast_k$는 [[normal-derivatives-of-layer-potentials|층 퍼텐셜의 법선도함수]]의 것이다. $X = C(\partial D)$는 연속함수 $\partial D \to \mathbb{C}$의 공간이고 고른 노름을 주며, $i_X$는 그 항등함수이다.

**경계적분방정식의 방법**은 $E$에서 헬름홀츠 방정식을 만족하는 [[radiation-condition|방사하는 해]]를, $\partial D$ 위의 미지함수 하나에 대한 적분방정식을 풀어 구하는 다음 절차이다.

- **쓸 수 있는 때.** 바깥의 매질이 균질하고 샘이 없으며, 곡면이 매끄럽고 자료가 곡면 위에 주어질 때. 특히 음장을 먼 곳이나 몇 점에서만 알면 될 때 좋다. 무한히 넓은 영역을 잘라 낼 필요가 없고 방사 조건이 저절로 성립한다.
- **첫째 단계.** 표현을 고른다. 밀도를 보조 미지수로 두는 간접 방법은 $u = \operatorname{DL}_k\psi - i\eta\operatorname{SL}_k\psi$이고, 경계에서의 물리량을 미지수로 두는 직접 방법은 (1)이다.
- **둘째 단계.** 경계값을 읽어 방정식을 세운다. 점프의 부호는 $\nu$의 방향, 기본해의 부호, 어느 쪽의 경계값인지의 셋으로 정해지므로, 상수 밀도의 구면처럼 답을 아는 경우로 확인한다.
- **셋째 단계.** 결합 상수를 고른다. 파수에 장애물의 크기를 곱한 수가 $1$ 이상이면 $\eta = k$, 작으면 장애물의 크기의 역수쯤으로 둔다. $\eta = 0$으로 두면 안쪽이 울리는 파수에서 틀린다.
- **넷째 단계.** 핵을 유한 개의 함수로 어림해 연립일차방정식으로 줄인다((2), (3)). 계수의 행렬은 빈 칸이 거의 없다.
- **다섯째 단계.** 연립방정식을 풀고, 밀도를 퍼텐셜이나 먼 곳의 진폭 $A$의 식에 넣는다. 안쪽에 점원을 둔 문제처럼 답을 아는 자료로 전체를 시험한다.
- **안 되는 때.** 바깥의 매질이 자리마다 다르거나 샘이 퍼져 있으면 부피의 미지수가 생긴다. 곡면에 모서리나 꼭짓점이 있으면 여기서 쓴 어림이 성립하지 않아 따로 다루어야 한다. 곡면에 아주 가까운 점의 값은 핵이 뾰족해 보통의 구적으로 얻기 어렵다. 파수가 크면 미지수의 개수가 대략 곡면의 넓이를 파장의 제곱으로 나눈 것에 비례해 늘어난다.

다음이 성립한다.

1. (**직접 방정식**) $u^i$가 $\overline{D}$를 품는 열린집합에서 헬름홀츠 방정식을 만족하는 매끄러운 함수이고, $u^s$가 $\overline{E}$에서 연속이고 $\partial D$에서 $u^s = -u^i$인 방사하는 해라 하자. $u = u^i + u^s$와 그 일계 편도함수는 $\partial D$까지 연속으로 늘어난다. $\psi = \partial_\nu u$($\partial D$에서)라 하자.
   - (i) $E$에서 $u^s = -\operatorname{SL}_k\psi$이고 $D$에서 $u^i = \operatorname{SL}_k\psi$이다.
   - (ii) $\partial D$에서
     $$
     \begin{aligned}
     \operatorname{Sl}_k\psi &= u^i, \\
     \tfrac{1}{2}\psi + \operatorname{Dl}^\ast_k\psi &= \partial_\nu u^i
     \end{aligned}
     $$
     이고, 둘을 섞은
     $$
     \begin{aligned}
     &\tfrac{1}{2}\psi + \operatorname{Dl}^\ast_k\psi - i\eta\operatorname{Sl}_k\psi \\
     &\quad = \partial_\nu u^i - i\eta u^i
     \end{aligned}
     $$
     의 해는 $X$에서 $\psi$ 하나뿐이다. 왼쪽이 정하는 작용소는 $X$에서 전단사이고 역함수가 유계이다.
   - (iii) $u^s(r\xi) = \frac{e^{ikr}}{r}(A(\xi) + O(1/r))$의 진폭은 $A(\xi) = -\frac{1}{4\pi}\int_{\partial D}e^{-ik\langle \xi, y \rangle}\psi(y)\,d\sigma(y)$이다.
2. (**어림 정리**) $L, L_m : X \to X$가 유계 작용소이고 $T = \frac{1}{2}i_X + L$이 [[invertible-operators-and-neumann-series|가역]]이며 $\lVert T^{-1} \rVert_{\mathrm{op}}\lVert L_m - L \rVert_{\mathrm{op}} \le \frac{1}{2}$이라 하자. 그러면 $T_m = \frac{1}{2}i_X + L_m$도 가역이다. $g, g_m \in X$이고 $T\psi = g$, $T_m\psi_m = g_m$이면
   $$
   \begin{aligned}
   &\lVert \psi_m - \psi \rVert_\infty \\
   &\ \le 2\lVert T^{-1} \rVert_{\mathrm{op}}\bigl(\lVert (L_m - L)\psi \rVert_\infty \\
   &\qquad\quad + \lVert g_m - g \rVert_\infty\bigr)
   \end{aligned}
   $$
   이다.
3. (**유한 개의 미지수**) $L$이 약한 특이 핵의 작용소이면, 모든 $\tau > 0$에 대하여 $\lVert L_m - L \rVert_{\mathrm{op}} \le \tau$이고
   $$
   \begin{aligned}
   &L_m\varphi(x) \\
   &\ = \sum_{j=1}^mp_j(x)\int_{\partial D}q_j\varphi\,d\sigma
   \end{aligned}
   $$
   인 자연수 $m$과 $p_j, q_j \in X$가 있다. 이때 $\frac{1}{2}\psi + L_m\psi = g$를 푸는 것은, $j = 1, \dots, m$에서
   $$
   \begin{aligned}
   &c_j + 2\sum_{l=1}^m\Bigl(\int_{\partial D}q_jp_l\,d\sigma\Bigr)c_l \\
   &\quad = 2\int_{\partial D}q_jg\,d\sigma
   \end{aligned}
   $$
   를 푸는 것과 같다. 해는 $c_j = \int_{\partial D}q_j\psi\,d\sigma$와 $\psi = 2\bigl(g - \sum_jc_jp_j\bigr)$로 서로 옮겨 간다.
:::

:::english
Let $D \subseteq \mathbb{R}^3$ be bounded and open with smooth boundary, $E = \mathbb{R}^3 - \overline{D}$ connected, $\nu$ the unit normal out of $D$, $k > 0$, $\eta \ne 0$ real, $X = C(\partial D)$ (complex-valued, uniform norm) with identity map $i_X$; the layer operators are as in the entries cited.

The **boundary integral equation method** finds an outgoing solution of the Helmholtz equation in $E$ by solving an integral equation for one unknown function on $\partial D$.

- **When to use it.** Homogeneous exterior without sources, smooth surface, data on the surface, field wanted far away or at few points.
- **Step 1.** Choose a representation: indirect, $u = \operatorname{DL}_k\psi - i\eta\operatorname{SL}_k\psi$, or direct, as in (1).
- **Step 2.** Read off boundary values. Check the sign of the jump on a case with a known answer.
- **Step 3.** Choose the coupling constant: $\eta = k$ when $k$ times the size of the obstacle is at least $1$, about the reciprocal of the size when it is small; never $0$.
- **Step 4.** Approximate the kernel by finitely many functions and obtain a (dense) linear system, (2) and (3).
- **Step 5.** Solve, insert the density into the potential or into the formula for the far-field amplitude $A$, and test the whole with known solutions.
- **When it fails.** Variable medium or volume sources; edges and corners (not covered by the estimates here); evaluation very near the surface; large $k$, where the number of unknowns grows like the area divided by the square of the wavelength.

1. (**Direct equations**) Let $u^i$ be a smooth solution near $\overline{D}$, $u^s$ the outgoing solution, continuous on $\overline{E}$, with $u^s = -u^i$ on $\partial D$, $u = u^i + u^s$. Then $u$ and its first derivatives extend continuously to $\partial D$; put $\psi = \partial_\nu u$. (i) $u^s = -\operatorname{SL}_k\psi$ in $E$ and $u^i = \operatorname{SL}_k\psi$ in $D$. (ii) On $\partial D$, $\operatorname{Sl}_k\psi = u^i$ and $\frac{1}{2}\psi + \operatorname{Dl}^\ast_k\psi = \partial_\nu u^i$; the combination $\frac{1}{2}\psi + \operatorname{Dl}^\ast_k\psi - i\eta\operatorname{Sl}_k\psi = \partial_\nu u^i - i\eta u^i$ has $\psi$ as its only solution in $X$, and the operator on its left is bijective on $X$ with bounded inverse. (iii) The far-field amplitude of $u^s$ is $A(\xi) = -\frac{1}{4\pi}\int_{\partial D}e^{-ik\langle \xi, y \rangle}\psi(y)\,d\sigma(y)$.
2. (**Approximation theorem**) Let $L, L_m$ be bounded on $X$, $T = \frac{1}{2}i_X + L$ invertible and $\lVert T^{-1} \rVert\lVert L_m - L \rVert \le \frac{1}{2}$. Then $T_m = \frac{1}{2}i_X + L_m$ is invertible, and $T\psi = g$, $T_m\psi_m = g_m$ imply $\lVert \psi_m - \psi \rVert_\infty \le 2\lVert T^{-1} \rVert(\lVert (L_m - L)\psi \rVert_\infty + \lVert g_m - g \rVert_\infty)$.
3. (**Finitely many unknowns**) If $L$ has a weakly singular kernel, then for every $\tau > 0$ there are $p_j, q_j \in X$, $j \le m$, such that $L_m\varphi = \sum_jp_j\int q_j\varphi\,d\sigma$ satisfies $\lVert L_m - L \rVert \le \tau$. Solving $\frac{1}{2}\psi + L_m\psi = g$ is equivalent to solving $c_j + 2\sum_l(\int q_jp_l\,d\sigma)c_l = 2\int q_jg\,d\sigma$, $j \le m$, through $c_j = \int q_j\psi\,d\sigma$ and $\psi = 2(g - \sum_jc_jp_j)$.
:::

## 직관

바깥 공간은 끝이 없고 컴퓨터의 기억 장치는 유한합니다. 그래서 공간을 잘라 격자를 놓으면 잘라 낸 자리에서 가짜 반사가 생기지 않게 따로 손을 써야 합니다. 경계적분방정식은 미지수를 아예 장애물의 표면에만 둡니다. 표면의 밀도를 알면 바깥의 모든 점의 음장이 적분 한 번으로 나오고, 쓰는 재료가 모두 나가는 점원이라 방사 조건도 공짜입니다.

대신 치르는 값이 있습니다. 표면의 모든 점이 모든 점에 영향을 주므로 행렬에 빈 칸이 없고, 핵이 한 점에서 끝없이 커져 구적에 공이 듭니다. 차원이 하나 줄어든 이득과 행렬이 가득 찬 손해를 견주어 방법을 고릅니다.

직접 방법과 간접 방법은 같은 작용소의 두 얼굴입니다. 간접 방법의 밀도에는 물리적인 뜻이 없지만 어떤 경계값에도 바로 쓸 수 있습니다. 직접 방법의 미지수 $\partial_\nu u$는 표면에서의 입자의 속도에 비례하는 양이므로, 그 자체가 알고 싶은 것일 때가 많습니다. 안쪽에서 $\operatorname{SL}_k\psi = u^i$라는 등식은 계산한 답을 안쪽의 한 점에서 시험하는 데에도 씁니다.

오차를 읽는 법은 (2)에 있습니다. 작용소와 자료를 잘못 놓은 만큼의 오차에 $2\lVert T^{-1} \rVert$을 곱한 것이 답의 오차입니다. 결합 상수를 잘 고르는 것은 이 배수를 작게 두는 일입니다.

## 왜 올바른가

**(1)의 (i).** $\partial D$의 둘레에서 $u^i$와 같은 매끄러운 함수 $\mathbb{R}^3 \to \mathbb{C}$가 있으므로([[smooth-bump-functions|매끄러운 범프 함수]]를 곱한다) [[combined-field-integral-equation|결합 적분방정식]]의 (5)에 의해 $u^s$와 그 편도함수는 $\overline{E}$까지 연속으로 늘어난다. [[helmholtz-representation-formula|표현 공식]]의 (2)를 $u^s$에, (1)을 $u^i$에 쓴다. 밀도는 모두 $\partial D$에서의 값이다. $E$의 점에서
$$
\begin{aligned}
u^s &= \operatorname{DL}_ku^s - \operatorname{SL}_k\partial_\nu u^s, \\
0 &= \operatorname{SL}_k\partial_\nu u^i - \operatorname{DL}_ku^i
\end{aligned}
$$
이다. 첫 식에서 둘째 식을 빼고 $\partial D$에서 $u^s + u^i = 0$을 쓰면 $E$에서 $u^s = -\operatorname{SL}_k(\partial_\nu u^s + \partial_\nu u^i) = -\operatorname{SL}_k\psi$이다. $D$의 점에서는
$$
\begin{aligned}
0 &= \operatorname{DL}_ku^s - \operatorname{SL}_k\partial_\nu u^s, \\
u^i &= \operatorname{SL}_k\partial_\nu u^i - \operatorname{DL}_ku^i
\end{aligned}
$$
이므로 둘째 식에서 첫 식을 빼면 $D$에서 $u^i = \operatorname{SL}_k\psi$이다.

**(1)의 (ii)와 (iii).** 단일층 퍼텐셜은 연속이므로 $\partial D$에서 $\operatorname{Sl}_k\psi = u^i$이다. $D$에서 $\operatorname{SL}_k\psi = u^i$의 법선도함수를 안쪽에서 읽으면 층 퍼텐셜의 법선도함수의 (1)에 의해 $\operatorname{Dl}^\ast_k\psi + \frac{1}{2}\psi = \partial_\nu u^i$이다. 섞은 식의 왼쪽의 작용소를 $T'$이라 하고, $T = \frac{1}{2}i_X + \operatorname{Dl}_k - i\eta\operatorname{Sl}_k$라 하자. $\operatorname{Dl}^\ast_k$의 핵은 $\operatorname{Dl}_k$의 핵의 두 변수를 바꾼 것이고 $\operatorname{Sl}_k$의 핵은 대칭이므로, [[weakly-singular-integrals-on-a-smooth-surface|매끄러운 곡면의 약한 특이 적분]]의 (2)의 (iii)에 의해 모든 $\varphi, \chi \in X$에서
$$
\int_{\partial D}(T\varphi)\chi\,d\sigma = \int_{\partial D}\varphi\,T'\chi\,d\sigma
$$
이다. $T'\chi = 0$이라 하자. $T$는 전사이므로(결합 적분방정식의 (1)) $T\varphi = \overline{\chi}$인 $\varphi$가 있고 $\int|\chi|^2\,d\sigma = 0$, 곧 $\chi = 0$이다. $T'$은 단사이므로 약한 특이 적분의 (5)에 의해 전단사이고 역함수가 유계이다. (iii)은 (i)과 단일층 퍼텐셜의 (1)에서 나온다.

**(2).** $r = \lVert T^{-1} \rVert\lVert T_m - T \rVert \le \frac{1}{2}$이므로 가역인 작용소와 노이만 급수의 (5)에 의해 $T_m$은 가역이고 $\lVert T_m^{-1} \rVert \le 2\lVert T^{-1} \rVert$이다. 그리고
$$
\begin{aligned}
&T_m(\psi_m - \psi) \\
&\ = g_m - g - (L_m - L)\psi
\end{aligned}
$$
이므로 어림이 나온다. 오차가 작용소의 차가 아니라 그것을 정확한 해 $\psi$에 쓴 값으로 눌린다는 것이 쓸모 있다.

**(3).** 어림하는 핵은 약한 특이 적분의 (2)의 (ii)가 준다. $\psi$가 방정식의 해이면 $c_j = \int q_j\psi\,d\sigma$로 둘 때 $\psi = 2(g - \sum_lc_lp_l)$이고, $q_j$를 곱해 적분하면 연립방정식이다. 거꾸로 $(c_j)$가 연립방정식의 해이고 $\psi = 2(g - \sum_lc_lp_l)$이면 $\int q_j\psi\,d\sigma = 2\int q_jg\,d\sigma - 2\sum_l(\int q_jp_l\,d\sigma)c_l = c_j$이므로 $\frac{1}{2}\psi + \sum_jp_j\int q_j\psi\,d\sigma = g$이다.

**단계들이 맞는 까닭.** 첫째와 둘째 단계의 표현은 어느 쪽이든 방사하는 해만 만들고, 결합 적분방정식의 (2)와 위의 (1)이 그 표현으로 실제의 해를 얻는다고 말한다. 셋째 단계에서 $\eta = 0$이 안 되는 까닭은 [[spurious-resonances-of-boundary-integral-equations|경계적분방정식의 가짜 공명]]의 (1)이다. 넷째 단계는 (2)와 (3)이다. 다섯째 단계에서 밀도의 오차는 음장의 오차로 이어진다. 단일층과 이중층 퍼텐셜은 밀도의 고른 노름의 상수배로 눌리므로, 밀도가 고르게 가까우면 바깥의 음장도 $\overline{E}$에서 고르게 가깝다.

## 예시와 반례

:::example[단위구면에 부딪치는 평면파]
$D = B(0, 1)$, $k = \eta = 1$이고 $u^i(x) = e^{i\langle x, d \rangle}$($d \in \mathbb{S}^2$)라 합시다. 자료를 [[plane-wave-expansion|평면파의 전개]]의 $N$차까지의 합으로 바꿉니다.
$$
\begin{aligned}
&g_N(y) = -\sum_{n=0}^N(2n + 1)i^nb_n(1) \\
&\qquad\quad \cdot \operatorname{Leg}_n(\langle y, d \rangle)
\end{aligned}
$$
각 항은 $n$차 구면조화함수이므로([[addition-theorem-for-spherical-harmonics|덧셈 정리]]의 (2)) 적분방정식은 항마다 수로 나누는 일이 됩니다. 밀도는 $n$차 항을 $\tau_n$으로 나눈 것이고, $A$의 식에 넣으면 $\tau_n$에 든 $kb_n' - i\eta b_n$이 지워져
$$
\begin{aligned}
&A_N(\xi) = i\sum_{n=0}^N(2n + 1) \\
&\qquad \cdot \frac{b_n(1)}{\mathsf{h}_n(1)}\operatorname{Leg}_n(\langle \xi, d \rangle)
\end{aligned}
$$
입니다($\mathsf{h}_n$은 [[spherical-hankel-functions|구면 한켈 함수]]). 결합 상수가 답에서 사라지는 것이 맞습니다. 앞쪽($\xi = d$)과 뒤쪽($\xi = -d$)의 값은 다음과 같습니다.

| $N$ | $A_N(d)$ | $A_N(-d)$ |
|---|---|---|
| $0$ | $-0.4546 + 0.7081i$ | $-0.4546 + 0.7081i$ |
| $1$ | $-1.0789 + 0.8441i$ | $0.1696 + 0.5720i$ |
| $2$ | $-1.1649 + 0.8456i$ | $0.0836 + 0.5735i$ |
| $3$ | $-1.1687 + 0.8456i$ | $0.0873 + 0.5735i$ |
| $4$ | $-1.1688 + 0.8456i$ | $0.0873 + 0.5735i$ |

자료의 오차는 $\sum_{n > N}\frac{1}{n!}$ 이하이고 해는 자료에 유계로 의존하므로 수렴은 보장되어 있습니다. 파장이 구의 반지름의 여섯 배쯤 되는 이 경우에는 다섯 항으로 넷째 자리까지 맞습니다.
:::

:::example[핵의 뾰족한 곳을 그냥 버리면]
단위구면에서 $k = \eta = 1$이고 자료가 상수일 때, 핵에 $\theta(\lVert x - y \rVert/\varepsilon)$을 곱해 가까운 곳을 버려 봅시다($\theta$는 약한 특이 적분의 자르는 함수). 상수의 고윳값 $\tau_0 = 0.5454 - 0.7081i$가 조금 달라지고, 바깥의 음장의 상대 오차는 $\varepsilon = 0.4, 0.2, 0.1$에서 $39\%$, $19\%$, $9.5\%$입니다. 오차가 $\varepsilon$에 비례합니다. 수렴은 하지만 느립니다. 그래서 실제 계산에서는 가까운 곳을 버리지 않고, 뾰족한 부분을 손으로 적분하거나 변수를 바꾸어 없앤 뒤에 구적을 씁니다.
:::

:::counterexample[점프의 부호를 거꾸로 적기]
단위구면에서 $k = \eta = 1$, $g = 1$일 때 $\frac{1}{2}i_X$ 대신 $-\frac{1}{2}i_X$를 넣어도 방정식은 아무 말썽 없이 풀립니다. 상수의 고윳값이 $\tau_0 - 1$로 바뀌므로 밀도는 $1/(\tau_0 - 1)$이고, 바깥의 경계값은 $\tau_0/(\tau_0 - 1) \approx 0.358 + 1.000i$가 되어 $1$과 전혀 다릅니다. 푼 것은 안쪽 경계값을 $1$로 맞추는 문제입니다. 연립방정식의 나머지가 작다는 것만 보아서는 이 잘못을 알 수 없고, 답을 아는 문제로 시험해야 드러납니다.
:::

## 확인 질문

:::check[장애물의 표면이 흡수가 없고 딱딱해서 $\partial_\nu u = 0$ 이면 (1)의 (i)과 같은 식은 어떻게 되나요? $u$ 와 일계 편도함수는 경계까지 연속이라고 가정합니다.]
같은 네 식에서 이번에는 $\partial_\nu u^s + \partial_\nu u^i = 0$을 씁니다. $E$에서는 $u^s = \operatorname{DL}_k(u^s + u^i) = \operatorname{DL}_ku$이고, $D$에서는 $u^i = -\operatorname{DL}_ku$입니다. 미지수는 표면의 압력 $u$이고, 안쪽 경계값을 읽으면 $\frac{1}{2}u - \operatorname{Dl}_ku = u^i$를 얻습니다.
:::

:::check[$\lVert T^{-1} \rVert_{\mathrm{op}} = 2$ 이고 $\lVert L_m - L \rVert_{\mathrm{op}} = 0.3$ 이면 (2)를 쓸 수 있나요?]
쓸 수 없습니다. 곱이 $0.6$이라 $\frac{1}{2}$을 넘습니다. 그렇다고 $T_m$이 가역이 아니라는 뜻은 아닙니다. 곱이 $1$보다 작으므로 $T_m$은 여전히 가역이고, $\lVert T_m^{-1} \rVert \le 2/(1 - 0.6) = 5$입니다. 어림의 배수가 $2\lVert T^{-1} \rVert = 4$ 대신 $5$로 바뀝니다.
:::

---
title: 스토크스 방정식의 안쪽 매끄러움
title_en: Interior Regularity for the Stokes Equations
aliases: [스토크스 방정식의 안쪽 어림, interior estimates for the Stokes equations, smoothness of weak Stokes solutions]
kind: theorem
field: partial-differential-equations
msc: ["35Q35", "35B65", "76D07"]
level: grad
summary: "힘이 매끄러우면 스토크스 방정식의 약한 해와 압력이 영역의 안쪽에서 매끄럽다는 것을 증명한다. 힘이 없으면 압력은 조화함수이고, 한 점의 속도의 미분을 둘레의 공에서 잰 크기로 누를 수 있다. 경계 가까이에서는 아무것도 말하지 않는다."
requires:
  - open-set-in-metric-space
  - sobolev-space-h1
  - weak-solution-of-the-stokes-problem
  - open-ball
  - weyl-lemma
  - pressure-from-a-vanishing-functional
  - smooth-bump-functions
  - newtonian-potential
  - restriction-and-zero-extension-in-l2
  - square-integrable-functions-on-an-open-set
  - interior-estimates-for-harmonic-functions
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 느린 정상 흐름의 선형 방정식 (p.51)"
    checked: original
    note: "출처는 힘이 없는 정상 선형 방정식을 적고, 회전을 잡아 소용돌이도의 라플라시안이 영이라는 것을 얻는다. 이 항목의 (2)는 같은 방정식에서 발산을 잡아 압력이 조화함수라는 것을 얻는다. 약한 해의 매끄러움과 안쪽 어림의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$, $\nu > 0$이고 $G \subseteq \mathbb{R}^n$은 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이다. 유계가 아니어도 된다. $f : G \to \mathbb{R}^n$은 매끄럽다. $u \in \mathbf{H}^1(G)^n$([[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]])이 $\operatorname{div} u = 0$이고, $\operatorname{div}\varphi = 0$인 모든 $\varphi \in C_c^\infty(G)^n$에서
$$
\nu\sum_{i,j=1}^{n}\langle \mathsf{D}_ju_i, J_G\partial_j\varphi_i \rangle = \int_G\langle f, \varphi \rangle
$$
를 만족한다고 하자. $u$의 경계값에 대해서는 아무것도 가정하지 않는다. [[weak-solution-of-the-stokes-problem|스토크스 문제의 약한 해]]는 $F = 0$이고 힘이 매끄러우면 이 가정을 만족한다. 다음이 성립한다.

1. (매끄러움) $u = J_GU$인 매끄러운 $U : G \to \mathbb{R}^n$이 정확히 하나 있다. 폐포가 $G$에 포함되는 [[open-ball|열린 공]] $B$마다, $B$에서
   $$
   \begin{gathered}
   -\nu\operatorname{lap} U + \operatorname{grad} P_B = f, \\
   \operatorname{div} U = 0
   \end{gathered}
   $$
   인 매끄러운 $P_B : B \to \mathbb{R}$가 상수를 더하는 것을 빼면 하나뿐이다. $G$가 사슬 영역이고 $u$가 힘이 $J_Gf$($f$의 성분은 $\mathcal{R}^2(G)$의 원소)인 스토크스 문제의 약한 해이면, 그 압력 $p$는 $p = J_GP$인 매끄러운 $P$로 주어지고 $P_B$ 대신 $P$를 쓸 수 있다.
2. (압력) $B$에서 $\operatorname{lap} P_B = \operatorname{div} f$이다. 특히 $f = 0$이면 $P_B$는 조화함수이고 $G$에서 $\operatorname{lap}\operatorname{lap} U = 0$이다.
3. (안쪽 어림) $f = 0$, $x \in G$, $r > 0$이고 $B = B(x, r)$의 폐포가 $G$에 포함된다고 하자. 편미분을 $k$번 잇달아 하는 $\partial_\tau$($|\tau| = k \ge 0$)마다 $n$과 $\tau$로만 정해지는 실수 $C_\tau'$이 있어
   $$
   \begin{aligned}
   |\partial_\tau U(x)| &\le \frac{C_\tau'}{r^{n/2 + |\tau|}} \\
   &\quad \cdot \bigl(\lVert u \rVert_B + r\lVert \mathsf{D}u \rVert_B\bigr)
   \end{aligned}
   $$
   이고, $|\tau| \ge 1$이면
   $$
   |\partial_\tau P_B(x)| \le \frac{C_\tau'\,\nu}{r^{n/2 + |\tau|}}\,\lVert \mathsf{D}u \rVert_B
   $$
   이다. $\lVert \cdot \rVert_B$는 $B$로 제한한 것의 노름이다.

경계 가까이에서의 매끄러움은 이 항목에서 말하지 않는다.
:::

:::english
Let $n \ge 2$, $\nu > 0$, let $G \subseteq \mathbb{R}^n$ be a nonempty open set, possibly unbounded, and let $f : G \to \mathbb{R}^n$ be smooth. Let $u \in \mathbf{H}^1(G)^n$ with $\operatorname{div} u = 0$ satisfy $\nu\sum_{i,j}\langle \mathsf{D}_ju_i, J_G\partial_j\varphi_i \rangle = \int_G\langle f, \varphi \rangle$ for all $\varphi \in C_c^\infty(G)^n$ with $\operatorname{div}\varphi = 0$. Nothing is assumed about boundary values.

1. (Smoothness) There is exactly one smooth $U : G \to \mathbb{R}^n$ with $u = J_GU$. On every open ball $B$ whose closure lies in $G$ there is a smooth $P_B$, unique up to an additive constant, with $-\nu\operatorname{lap} U + \operatorname{grad} P_B = f$ and $\operatorname{div} U = 0$ in $B$. If $G$ is a chain domain and $u$ is the weak solution of the Stokes problem with force $J_Gf$, the components of $f$ lying in $\mathcal{R}^2(G)$, then its pressure is $J_GP$ with $P$ smooth, and $P$ can be used in place of every $P_B$.
2. (Pressure) $\operatorname{lap} P_B = \operatorname{div} f$ in $B$. In particular, if $f = 0$ then $P_B$ is harmonic and $\operatorname{lap}\operatorname{lap} U = 0$ in $G$.
3. (Interior estimates) Let $f = 0$ and let the closure of $B = B(x, r)$ lie in $G$. For each iterated partial derivative $\partial_\tau$ of order $|\tau| \ge 0$ there is $C_\tau'$, depending only on $n$ and $\tau$, with $|\partial_\tau U(x)| \le C_\tau'r^{-n/2-|\tau|}(\lVert u \rVert_B + r\lVert \mathsf{D}u \rVert_B)$, and $|\partial_\tau P_B(x)| \le C_\tau'\nu r^{-n/2-|\tau|}\lVert \mathsf{D}u \rVert_B$ if $|\tau| \ge 1$.

Nothing is said about regularity near the boundary.
:::

## 직관

약한 해는 제곱적분가능한 도함수까지만 가진 원소로 얻었습니다. 그런데 점성은 흐름을 고르게 폅니다. 벽에서 떨어진 곳에서는 모서리나 튀는 곳이 남아 있을 수 없고, 해는 저절로 무한히 미분할 수 있는 함수가 됩니다.

증명에서 걸리는 것은 압력입니다. 압력을 이미 안다면 속도의 성분은 저마다 푸아송 방정식을 만족하므로 [[weyl-lemma|바일의 보조정리]]로 끝납니다. 압력만 따로 떼어 내려면 방정식의 발산을 잡습니다. 그러면 속도가 사라지고 $\operatorname{lap} p = \operatorname{div} f$가 남습니다. 약한 꼴에서 이 일을 하는 것이 기울기인 시험장을 넣는 계산입니다.

(3)에는 작은 묘수가 하나 있습니다. $f = 0$일 때 속도의 성분은 조화함수가 아니지만, $\frac{1}{2\nu}(y_i - x_i)P(y)$를 빼면 조화함수가 됩니다. 좌표와 조화함수의 곱의 라플라시안이 도함수의 두 배이기 때문입니다. 그래서 조화함수의 안쪽 어림을 그대로 쓸 수 있습니다.

경계에서는 사정이 다릅니다. 벽의 모양이나 벽에서의 속도가 거칠면 흐름도 벽 곁에서 거칩니다. 벽이 매끄러울 때 벽까지 매끄럽다는 정리도 있지만, 이 사이트에서는 증명하지 않습니다.

## 증명

:::idea
공에서 압력을 되찾고, 기울기인 시험장을 넣어 압력의 방정식을 얻는다. 뉴턴 퍼텐셜을 빼면 바일의 보조정리를 쓸 수 있으므로 압력이 매끄럽다. 그다음 속도의 성분에 같은 일을 한다.
:::

:::hint
$\eta \in C_c^\infty(B)$일 때 $\varphi = \operatorname{grad}\eta$는 발산이 $0$이 아니어도 압력이 든 식에는 넣을 수 있습니다. 왼쪽의 점성의 항은 어떻게 됩니까?
:::

:::hint
$\operatorname{lap}(y_iP(y))$를 $P$가 조화함수일 때 계산해 보세요.
:::

:::proof
**공에서의 압력.** $B$가 열린 공이고 $\overline{B} \subseteq G$라 하자. $\varphi \in C_c^\infty(G)^n$에 대하여
$$
\begin{aligned}
&\mathcal{F}(\varphi) = \nu\sum_{i,j=1}^{n}\langle \mathsf{D}_ju_i, J_G\partial_j\varphi_i \rangle \\
&\qquad - \int_G\langle f, \varphi \rangle
\end{aligned}
$$
로 둔다. $\varphi \in C_c^\infty(B)^n$이면 푸앵카레–프리드릭스 부등식에 의해 $|\mathcal{F}(\varphi)| \le M_B\lVert D\varphi \rVert_B$인 $M_B$가 있고, $f = 0$이면 $M_B = \nu\lVert \mathsf{D}u \rVert_B$로 잡을 수 있다. [[pressure-from-a-vanishing-functional|발산이 없는 시험함수에서 사라지는 범함수]]의 (2)에 의해, 모든 $\varphi \in C_c^\infty(B)^n$에서
$$
\mathcal{F}(\varphi) = \langle p_B, J_B\operatorname{div}\varphi \rangle \qquad (*)
$$
인 $p_B \in \mathbf{L}^2_0(B)$가 정확히 하나 있고 $\lVert p_B \rVert \le C_nM_B$이다.

**압력의 방정식.** $\eta \in C_c^\infty(B)$이고 $\varphi = \operatorname{grad}\eta$라 하자. 약한 도함수의 정의에서
$$
\begin{aligned}
&\sum_{i,j=1}^{n}\langle \mathsf{D}_ju_i, J_G\partial_j\partial_i\eta \rangle \\
&\quad = -\sum_{i=1}^{n}\langle u_i, J_G\partial_i\operatorname{lap}\eta \rangle \\
&\quad = \langle \operatorname{div} u, J_G\operatorname{lap}\eta \rangle = 0
\end{aligned}
$$
이다. 부분적분을 쓰면 $(*)$는
$$
\langle p_B, J_B\operatorname{lap}\eta \rangle = \int_B(\operatorname{div} f)\,\eta \qquad (**)
$$
가 된다.

**1의 증명.** $B$와 중심이 같고 반지름이 더 작은 열린 공 $B' \subseteq B$를 잡고, $B'$에서 $1$인 $\chi \in C_c^\infty(B)$를 잡는다([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]). $g_0 = \operatorname{New}(\chi\operatorname{div} f)$는 [[newtonian-potential|뉴턴 퍼텐셜]]의 (1)과 (2)에 의해 매끄럽고 $B'$에서 $\operatorname{lap} g_0 = \operatorname{div} f$이다. $(**)$에 의해 $\operatorname{res}_{B'}p_B - J_{B'}g_0$은 바일의 보조정리의 (3)의 가정을 만족하므로 조화함수로 주어지고, $\operatorname{res}_{B'}p_B = J_{B'}P$인 매끄러운 $P : B' \to \mathbb{R}$가 있다.

$\eta \in C_c^\infty(B')$이고 $\varphi = \eta e_i$를 $(*)$에 넣자. 여기서 $e_i$는 $i$번째 표준 단위벡터이다. 부분적분에서
$$
\begin{aligned}
&-\nu\langle u_i, J_G\operatorname{lap}\eta \rangle \\
&\quad = \int_{B'}(f_i - \partial_iP)\,\eta
\end{aligned}
$$
이다. $B'$과 중심이 같고 더 작은 공 $B''$에서 $1$인 $\chi_1 \in C_c^\infty(B')$을 잡고 $g_i = \nu^{-1}\operatorname{New}(\chi_1(\partial_iP - f_i))$로 두면, 앞에서처럼 $\operatorname{res}_{B''}u_i - J_{B''}g_i$는 바일의 보조정리의 가정을 만족한다. 그러므로 $\operatorname{res}_{B''}u_i$는 매끄러운 함수로 주어진다.

$G$의 점마다 그 점을 중심으로 이렇게 얻은 공 $B''$이 있다. 연속함수는 그것이 주는 원소로 정해지므로, 이런 공 위의 매끄러운 함수들은 겹치는 곳에서 같고 $G$ 위의 매끄러운 $U$ 하나를 이룬다. $u$와 $U$가 주는 원소는 이런 공마다 같다. $0 \le \zeta \le 1$인 $\zeta \in C_c^\infty(G)$이면 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (4)에 의해 $J_G(\zeta U_i) = \mathsf{M}_\zeta u_i$이므로 $\int_G\zeta^2U_i^2 \le \lVert u_i \rVert^2$이다. 따라서 $U_i \in \mathcal{R}^2(G)$([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]])이고, 같은 (4)에 의해 $u = J_GU$이다.

$B$의 점마다 그 점을 중심으로 하고 폐포가 $B$에 포함되는 공에서도 같은 논법을 쓴다. 범함수 항목의 (3)에 의해 그 공의 압력은 $p_B$를 제한한 것과 상수만큼 다르므로, $p_B$는 $B$ 전체에서 매끄러운 $P_B$로 주어진다. $(*)$에서 부분적분하면 모든 $\varphi \in C_c^\infty(B)^n$에서
$$
\int_B\langle -\nu\operatorname{lap} U + \operatorname{grad} P_B - f, \varphi \rangle = 0
$$
이므로 방정식이 $B$의 모든 점에서 성립한다. 기울기가 정해지므로 $P_B$는 상수를 빼면 하나뿐이다. $\operatorname{div} U$는 연속이고 $\operatorname{div} u = 0$을 주는 함수이므로 $0$이다.

$G$가 사슬 영역이고 $u$가 약한 해이면, 압력의 등식을 $B$의 시험함수에만 써서 $(*)$와 견주면 $\operatorname{res}_Bp - p_B$는 상수함수가 준다. 그러므로 $p$는 공마다 매끄러운 함수로 주어지고, 앞에서처럼 $G$ 전체의 $P$가 얻어진다.

**2의 증명.** 방정식의 발산을 잡으면 $\operatorname{lap} P_B = \operatorname{div} f$이다. $f = 0$이면 방정식에 라플라시안을 해서 $\nu\operatorname{lap}\operatorname{lap} U = \operatorname{grad}\operatorname{lap} P_B = 0$이다.

**3의 증명.** $P = P_B$를 $\int_BP = 0$이 되게 고르면 $\lVert P \rVert_B = \lVert p_B \rVert \le C_n\nu\lVert \mathsf{D}u \rVert_B$이다. $P$는 조화함수이므로 [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (1)에서 압력의 어림이 나온다. $y \in B$에서
$$
h_i(y) = U_i(y) - \frac{1}{2\nu}(y_i - x_i)P(y)
$$
로 두자. $\operatorname{lap} U_i = \nu^{-1}\partial_iP$이고 $\operatorname{lap}((y_i - x_i)P) = 2\partial_iP$이므로 $h_i$는 조화함수이고
$$
\lVert h_i \rVert_B \le \lVert u_i \rVert_B + \frac{C_nr}{2}\lVert \mathsf{D}u \rVert_B
$$
이다. $\tau$ 가운데 $i$번째 좌표로 미분하는 것이 $m$개이면
$$
\begin{aligned}
&\partial_\tau U_i(x) = \partial_\tau h_i(x) \\
&\quad + \frac{m}{2\nu}\partial_{\tau'}P(x)
\end{aligned}
$$
이다. $m \ge 1$일 때 $\tau'$은 $\tau$에서 $\partial_i$ 하나를 뺀 것이고, $m = 0$이면 둘째 항은 없다. 두 항에 안쪽 어림을 쓰면 둘째 항은 $r^{-n/2 - |\tau| + 1}\lVert \mathsf{D}u \rVert_B$의 상수배 이하이다.
:::

## 예시와 반례

:::example[평면의 전단 흐름]
$n = 2$, $U = (x_2^2, 0)$이라 합니다. $\operatorname{div} U = 0$이고 $\operatorname{lap} U = (2, 0)$이므로 $P = 2\nu x_1$로 힘이 없는 스토크스 방정식을 만족합니다. $P$는 조화함수입니다. 중심이 $x = 0$일 때 증명의 함수는
$$
\begin{gathered}
h_1 = x_2^2 - x_1^2, \quad h_2 = -x_1x_2
\end{gathered}
$$
이고 둘 다 조화함수입니다. $U_1 = x_2^2$ 자신은 조화함수가 아닙니다.
:::

:::counterexample[벽까지 매끄럽지는 않은 해]
$G$가 평면의 단위 원판이고 $z = x_1 + ix_2$일 때, $\operatorname{Re}(1 - z)^{3/2}$의 기울기를 $U$라 합니다. $1 - z$의 실수부가 양수이므로 $z = 0$에서 $1$인 거듭제곱의 가지가 정해집니다. $U$의 성분은 조화함수이고 $\operatorname{div} U = 0$이므로 $f = 0$, $P = 0$으로 스토크스 방정식을 만족합니다. 점 $(1, 0)$까지의 거리를 $\varrho$라 하면 $U$의 크기는 $\frac32\varrho^{1/2}$이고 $U$의 일계 도함수의 크기는 $\varrho^{-1/2}$의 상수배입니다. $\varrho^{-1}$은 평면에서 적분가능하므로 $U$는 가정을 모두 만족합니다.

안쪽에서는 $U$가 매끄럽지만 일계 도함수는 $(1, 0)$ 근처에서 유계가 아닙니다. (3)에서 $r$이 작아질 때 오른쪽이 커지는 것은 이런 까닭에 피할 수 없습니다.
:::

## 확인 질문

:::check[압력이 상수를 빼고만 정해지는데 (3)에서 압력 자체의 어림을 적지 않은 까닭은 무엇인가?]
$P_B$에 큰 상수를 더해도 방정식은 그대로이므로 $|P_B(x)|$는 속도로 누를 수 없습니다. 미분하면 상수가 사라지므로 $|\tau| \ge 1$에서만 말할 수 있습니다. 평균이 $0$인 것을 고르면 $|\tau| = 0$에서도 같은 어림이 성립합니다.
:::

:::check[이 정리는 벽 곁의 흐름에 대해 무엇을 말해 주는가?]
벽에서 거리가 $\delta$인 점에서 $r$을 $\delta$보다 작게 잡은 어림을 줍니다. $\delta$가 작아지면 한계는 커집니다. 벽에 닿는 점에서 도함수가 있는지는 말해 주지 않습니다.
:::

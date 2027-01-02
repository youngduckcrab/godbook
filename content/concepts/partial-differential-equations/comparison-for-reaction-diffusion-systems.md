---
title: "연립방정식의 비교: 협력과 경쟁"
title_en: "Comparison for Systems: Cooperation and Competition"
aliases: [협력 연립방정식, 경쟁 연립방정식의 순서, 연립방정식의 비교 원리, 협력하는 반응항, cooperative system, quasimonotone system, comparison principle for systems, competitive order]
kind: theorem
field: partial-differential-equations
msc: ["35B51", "35K57", "35K45", "92D25"]
level: grad
summary: 성분마다 다른 성분이 커질 때 함께 빨라지는 협력 연립방정식에서는 방정식 하나일 때처럼 처음의 순서가 보존된다. 두 종의 경쟁에서는 한쪽 부등호를 뒤집은 순서가 보존된다. 부호 조건이 없어도 두 해의 차는 지수함수로 눌리지만, 순서는 깨질 수 있다.
requires: [reaction-diffusion-equation, mild-solutions-of-reaction-diffusion-equations, regularity-and-limits-of-reaction-diffusion-solutions, reflection-method-for-reaction-diffusion, comparison-on-space-time-regions, invariant-rectangles-for-reaction-diffusion-systems, classical-reaction-diffusion-systems, extreme-value-theorem-for-compact-spaces, heine-borel-in-rn, interior-extremum, second-derivative-test, chain-rule, continuously-differentiable-map, fundamental-theorem-of-calculus-first-form]
proof: full
sources:
  - ref: kenne-sign-of-the-wave-speed
    loc: "1절 식 (1.1) (p.1), 식 (1.2)–(1.4) (p.2)"
    checked: original
    note: "출처의 (1.1)은 확산계수가 1 과 d 인 두 종의 경쟁 방정식이고, (1.4)는 한 성분이 줄고 다른 성분이 늘어나는 진행파의 단조성이다. 이 항목의 (3)의 순서, 곧 한 성분의 부등호를 뒤집은 순서는 이 단조성과 같은 방향이다. (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수, $0 < T < \infty$, $d_1, \dots, d_m > 0$이고, [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$와 그 부등식을 다룬다. $|y| = \max_i |y_i|$, 국소 립시츠와 수 $\mathcal{L}_R$은 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]], $C^{2,1}$은 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 것이고, $y \le z$는 모든 성분에서 $y_i \le z_i$라는 뜻이다. 다음 세 자리 가운데 하나를 정한다.

- (가) $D = \mathbb{R}^n$이고, 아래의 함수는 모두 $\mathbb{R}^n \times [0, T]$에서 연속이고 유계이다.
- (나) $D = \mathsf{B}$는 열린 상자이고, 아래의 함수는 모두 $\overline{\mathsf{B}} \times [0, T]$에서 연속이며, $0 < t \le T$일 때 모든 면의 모든 점에서 바깥쪽 법선 도함수 $\partial_\nu$를 갖는다([[reflection-method-for-reaction-diffusion|반사법]]의 것).
- (다) $D$는 유계 열린집합이고, 아래의 함수는 모두 $\overline{D} \times [0, T]$에서 연속이다.

아래의 함수의 성분은 모두 $C^{2,1}(D \times (0, T])$에 든다고 한다. 두 함수 $v$, $w$가 **경계에서 $v \le w$의 순서에 맞는다**는 것은 (가)에서는 조건이 없고, (나)에서는 모든 면에서 $\partial_\nu v_i \le \partial_\nu w_i$, (다)에서는 $\partial D \times (0, T]$에서 $v \le w$라는 뜻이다.

1. (**협력하는 선형방정식**) $c_{ij} : D \times (0, T] \to \mathbb{R}$는 $|c_{ij}| \le \Lambda$인 함수이고, $i \ne j$이면 $c_{ij} \ge 0$이라 하자. 연속은 가정하지 않는다. $w$가 $D \times (0, T]$에서
   $$
   \begin{aligned}
   \partial_tw_i &\ge d_i\operatorname{lap} w_i + \sum_{j=1}^{m} c_{ij}w_j \\
   &\qquad (1 \le i \le m)
   \end{aligned}
   $$
   를 만족하고 $w(\cdot, 0) \ge 0$이며, $0$과 $w$가 경계에서 $0 \le w$의 순서에 맞으면, $w \ge 0$이다.
2. (**협력 연립방정식**) $K \subseteq \mathbb{R}^m$은 볼록한 닫힌집합이고, $f$는 $K$를 포함하는 열린집합에서 $\mathbb{R}^m$으로 가는 [[continuously-differentiable-map|연속미분가능한 사상]]이며, $K$에서
   $$
   \partial_jf_i \ge 0 \quad (i \ne j)
   $$
   라 하자. 이때 $f$가 $K$에서 **협력한다**(cooperative)고 한다. $K$에서 값을 갖는 $u$, $v$가 $D \times (0, T]$에서
   $$
   \begin{aligned}
   \partial_tu_i &\le d_i\operatorname{lap} u_i + f_i(u), \\
   \partial_tv_i &\ge d_i\operatorname{lap} v_i + f_i(v)
   \end{aligned}
   $$
   를 만족하고 $u(\cdot, 0) \le v(\cdot, 0)$이며 경계에서 $u \le v$의 순서에 맞으면, $u \le v$이다. 두 해 사이의 순서와, 해와 고전적인 아랫해·윗해 사이의 순서가 모두 이 꼴이다. $m = 1$이면 (나)의 경우를 빼고 [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]에 든다.
3. (**두 종의 경쟁**) $m = 2$이고 $K$, $f$는 (2)와 같되 부호 조건이
   $$
   \partial_2f_1 \le 0, \qquad \partial_1f_2 \le 0
   $$
   이라 하자. $K$에서 값을 갖는 $u$, $v$가 $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$와 같은 꼴의 $v$의 방정식을 만족하고, 처음에
   $$
   u_1 \le v_1, \qquad u_2 \ge v_2
   $$
   이며 경계에서도 $u_1 \le v_1$, $v_2 \le u_2$의 순서에 맞으면, 모든 점에서 $u_1 \le v_1$, $u_2 \ge v_2$이다. $u$의 첫 식을 $\le$, 둘째 식을 $\ge$로, $v$의 첫 식을 $\ge$, 둘째 식을 $\le$로 바꾸어도 그렇다.
4. (**부호 조건이 없을 때의 어림**) $f : \mathbb{R}^m \to \mathbb{R}^m$은 국소 립시츠이고 $u$, $v$가 $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$와 같은 꼴의 $v$의 방정식을 만족하며 $|u|, |v| \le R$이라 하자. (나)에서는 모든 면에서 $\partial_\nu u_i = \partial_\nu v_i$, (다)에서는 $\partial D$에서 $u = v$라 하자. 그러면 모든 점에서
   $$
   \begin{aligned}
   &|u(x, t) - v(x, t)| \\
   &\ \le e^{\mathcal{L}_Rt}\sup_{y \in D} |u(y, 0) - v(y, 0)|
   \end{aligned}
   $$
   이다. 특히 처음 값과 경계조건이 같으면 $u = v$이다.
5. (**부호 조건은 뺄 수 없다**) $(c_{ij})$가 상수 행렬이고 어떤 $k \ne l$에서 $c_{kl} < 0$이라 하자. (가)와 (나)에서, $w(\cdot, 0) \ge 0$이 $l$째 성분이 $1$이고 나머지가 $0$인 상수이고 $\partial_tw_i = d_i\operatorname{lap} w_i + \sum_j c_{ij}w_j$이면(적분방정식의 해), 모든 작은 $t > 0$에서 $w_k < 0$이다. $d_1$, $d_2 > 0$이 무엇이든 $c_{11} = c_{12} = c_{22} = 0$, $c_{21} = -1$이고 $w(\cdot, 0) = (1, 0)$이면 $w = (1, -t)$이다.
:::

:::english
Let $n, m$ be natural numbers, $0 < T < \infty$, $d_1, \dots, d_m > 0$; $|y| = \max_i |y_i|$, local Lipschitz continuity with its constants $\mathcal{L}_R$ and $C^{2,1}$ are as before, and $y \le z$ means $y_i \le z_i$ for all $i$. Fix one of three settings: (가) $D = \mathbb{R}^n$ and all functions below are continuous and bounded on $\mathbb{R}^n \times [0, T]$; (나) $D = \mathsf{B}$ is an open box and all functions below are continuous on $\overline{\mathsf{B}} \times [0, T]$ and have outer normal derivatives $\partial_\nu$ at every point of every face for $0 < t \le T$; (다) $D$ is a bounded open set and all functions below are continuous on $\overline{D} \times [0, T]$. All components are assumed to be in $C^{2,1}(D \times (0, T])$. We say that $v$, $w$ **respect the order $v \le w$ at the boundary** if: in (가), no condition; in (나), $\partial_\nu v_i \le \partial_\nu w_i$ on all faces; in (다), $v \le w$ on $\partial D \times (0, T]$.

1. (**Cooperative linear systems**) Let $c_{ij} : D \times (0, T] \to \mathbb{R}$ be functions with $|c_{ij}| \le \Lambda$ and $c_{ij} \ge 0$ for $i \ne j$; continuity is not assumed. If $\partial_tw_i \ge d_i\operatorname{lap} w_i + \sum_j c_{ij}w_j$ on $D \times (0, T]$ for all $i$, $w(\cdot, 0) \ge 0$, and $0$, $w$ respect the order $0 \le w$ at the boundary, then $w \ge 0$.
2. (**Cooperative systems**) Let $K \subseteq \mathbb{R}^m$ be closed and convex, $f$ a continuously differentiable map from an open set containing $K$ to $\mathbb{R}^m$, and $\partial_jf_i \ge 0$ on $K$ for $i \ne j$; then $f$ is called **cooperative** on $K$. If $u$, $v$ with values in $K$ satisfy $\partial_tu_i \le d_i\operatorname{lap} u_i + f_i(u)$ and $\partial_tv_i \ge d_i\operatorname{lap} v_i + f_i(v)$ on $D \times (0, T]$, $u(\cdot, 0) \le v(\cdot, 0)$, and they respect the order $u \le v$ at the boundary, then $u \le v$. This covers the order between two solutions and between a solution and a classical sub- or supersolution. For $m = 1$, except in (나), it is contained in the comparison principle on space–time regions.
3. (**Two competing species**) Let $m = 2$ and $K$, $f$ as in (2) but with $\partial_2f_1 \le 0$, $\partial_1f_2 \le 0$ on $K$. Let $u$, $v$ with values in $K$ satisfy $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ and the same equations for $v$. If $u_1 \le v_1$, $u_2 \ge v_2$ initially and the orders $u_1 \le v_1$, $v_2 \le u_2$ are respected at the boundary, then $u_1 \le v_1$, $u_2 \ge v_2$ everywhere. The same holds if the first equation for $u$ is replaced by $\le$ and the second by $\ge$, and the first for $v$ by $\ge$ and the second by $\le$.
4. (**An estimate without signs**) Let $f : \mathbb{R}^m \to \mathbb{R}^m$ be locally Lipschitz, let $u$, $v$ satisfy $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ and the same for $v$, and $|u|, |v| \le R$. In (나) let $\partial_\nu u_i = \partial_\nu v_i$ on all faces, in (다) let $u = v$ on $\partial D$. Then $|u(x, t) - v(x, t)| \le e^{\mathcal{L}_Rt}\sup_{y \in D} |u(y, 0) - v(y, 0)|$ everywhere. In particular $u = v$ if the initial and boundary conditions agree.
5. (**The sign condition cannot be dropped**) Let $(c_{ij})$ be a constant matrix with $c_{kl} < 0$ for some $k \ne l$. In (가) and (나), if $w(\cdot, 0) \ge 0$ is the constant whose $l$-th component is $1$ and whose other components are $0$, and $\partial_tw_i = d_i\operatorname{lap} w_i + \sum_j c_{ij}w_j$ (mild solution), then $w_k < 0$ for all small $t > 0$. For any $d_1, d_2 > 0$, if $c_{11} = c_{12} = c_{22} = 0$, $c_{21} = -1$ and $w(\cdot, 0) = (1, 0)$, then $w = (1, -t)$.
:::

## 직관

방정식이 하나이면 처음에 큰 것이 끝까지 큽니다. 둘 이상이 서로 얽히면 그렇지 않을 수 있습니다. 내가 많아진 것이 상대를 줄이고 그것이 다시 나에게 돌아오기 때문입니다.

그래도 순서가 지켜지는 경우가 둘 있습니다. 첫째는 **협력**입니다. 상대가 많을수록 나도 빨리 늘어나면, 모두가 조금씩 많은 쪽이 끝까지 모두 많습니다. 어느 성분이 먼저 따라잡히려는 순간을 보면 됩니다. 그 성분의 차는 $0$인데, 다른 성분의 차는 아직 $0$ 이상이므로 그쪽의 도움은 차를 벌리는 방향입니다.

둘째는 **두 종의 경쟁**입니다. 상대가 적을수록 나에게 좋으므로, 내가 많고 상대가 적은 상황은 스스로를 굳힙니다. 둘째 종의 부호를 바꾸어 "얼마나 적은가"를 재면 경쟁은 협력이 됩니다. 서로 모두 경쟁하는 종이 셋이면 이 수법이 통하지 않습니다. 셋 가운데 둘은 같은 부호를 갖게 되고 그 둘은 여전히 경쟁합니다.

한쪽은 상대를 돕고 다른 쪽은 상대를 줄이는 관계, 곧 포식이나 활성인자와 억제인자에서는 두 순서 가운데 어느 것도 지켜지지 않을 수 있습니다.

## 증명

:::idea
$e^{-\lambda t}w_i$의 가장 작은 값이 음수라고 하고, 그 성분과 그 점을 본다. 확산은 그 값을 올리려 하고, 다른 성분은 그보다 더 작지 않으므로 도움을 덜 줄 수는 있어도 정해진 만큼밖에 끌어내리지 못한다. $\lambda$가 크면 모순이다.
:::

:::hint
(가)에서는 $\varepsilon\sqrt{1 + \lVert x \rVert^2}$을, (나)에서는 모든 면에서 $\partial_\nu q = 1$인 $q$의 작은 배수를 더한다.
:::

:::hint
(2)에서 $f_i(v) - f_i(u)$를 $u$에서 $v$로 가는 선분 위의 적분으로 쓰면 (1)의 꼴이 된다. (4)에서는 $|u_i - v_i|$를 $\pm(u_i - v_i)$ 가운데 큰 것으로 보고 직접 같은 논증을 한다.
:::

:::proof
**견주는 함수.** (가)에서 $q(x) = \sqrt{1 + \lVert x \rVert^2}$, (나)에서 $q(x) = \sum_j \frac{1}{\ell_j}(x_j - \frac{\ell_j}{2})^2$, (다)에서 $q = 0$이라 하자. 어느 경우에나 $q \ge 0$이고 $0 \le \operatorname{lap} q \le N$인 상수 $N$이 있으며, (나)에서는 모든 면에서 $\partial_\nu q = 1$이다. $d = \max_i d_i$라 하자.

**1의 증명.** $\lambda > m\Lambda$라 하고, $\overline{D} \times [0, T]$에서 $e^{-\lambda t}w_i$의 값 가운데 음수가 있다고 하자. 모든 $i$와 모든 점에서의 그 하한을 $-\mu_0 < 0$이라 하자. $\varepsilon > 0$마다
$$
\Theta_i = e^{-\lambda t}w_i + \varepsilon q
$$
의 모든 $i$와 모든 점에서의 하한을 $-\mu_\varepsilon$이라 하자. $q$는 점마다 유한하므로 $\varepsilon \to 0$일 때 $\mu_\varepsilon \to \mu_0$이고, $\varepsilon$이 작으면 $\mu_\varepsilon > 0$이다. 이 하한은 최솟값이다. (나)와 (다)에서는 $\overline{D} \times [0, T]$가 [[extreme-value-theorem-for-compact-spaces|콤팩트]]이고, (가)에서는 $w$가 유계이므로 $\Theta_i \le 0$인 점 전체가 유계인 닫힌집합, 곧 [[heine-borel-in-rn|콤팩트 집합]]이기 때문이다. 최솟값을 성분 $k$와 점 $P = (p, t_0)$에서 갖는다고 하자. $w(\cdot, 0) \ge 0$이므로 $t_0 > 0$이다. (다)에서 $p \in \partial D$이면 $\Theta_k(P) \ge 0$이므로 그럴 수 없다. (나)에서 $p$가 어떤 면의 점이면 작은 $s > 0$에서 $\Theta_k(P) \le \Theta_k(p - s\nu, t_0)$이므로 $e^{-\lambda t_0}\partial_\nu w_k(P) + \varepsilon \le 0$인데, $\partial_\nu w_k \ge 0$이므로 그럴 수 없다. 그래서 $p \in D$이다.

$E = e^{\lambda t_0}$, $\mu' = \mu_\varepsilon + \varepsilon q(p) > 0$이라 하자. $w_k(P) = -E\mu'$이고 모든 $j$에서 $w_j(P) \ge -E\mu'$이다. $P$에서 $\Theta_k$는 과거 쪽에서 최소이므로 $\partial_t\Theta_k \le 0$이고, [[interior-extremum|극값의 정리]]와 [[second-derivative-test|이계도함수 판정법]]의 (3)에 의해 $\operatorname{lap}\Theta_k \ge 0$이다. 곧 $P$에서
$$
\begin{aligned}
\partial_tw_k &\le \lambda w_k = -\lambda E\mu', \\
\operatorname{lap} w_k &\ge -E\varepsilon N
\end{aligned}
$$
이다. 또 $c_{kk}w_k \ge -\Lambda E\mu'$이고, $j \ne k$이면 $c_{kj} \ge 0$이므로 $c_{kj}w_j \ge -c_{kj}E\mu' \ge -\Lambda E\mu'$이다. $w$의 부등식에 넣으면
$$
-\lambda E\mu' \ge -dE\varepsilon N - m\Lambda E\mu'
$$
이고, 따라서 $(\lambda - m\Lambda)\mu_\varepsilon \le (\lambda - m\Lambda)\mu' \le dN\varepsilon$이다. $\varepsilon \to 0$이면 $(\lambda - m\Lambda)\mu_0 \le 0$이 되어 모순이다.

**2의 증명.** $w = v - u$라 하자. $K$가 볼록하므로 $0 \le s \le 1$에서 $u + s(v - u) \in K$이고, [[chain-rule|연쇄 법칙]]과 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]에 의해
$$
\begin{gathered}
f_i(v) - f_i(u) = \sum_{j=1}^{m} c_{ij}w_j, \\
c_{ij} = \int_0^1 \partial_jf_i\bigl(u + s(v - u)\bigr)\,ds
\end{gathered}
$$
이다. $u$와 $v$는 유계이므로 이 점들은 $K$와 어떤 닫힌 공의 교집합인 콤팩트 집합에 들고, 거기서 $\partial_jf_i$는 유계이다. 그래서 $c_{ij}$는 유계이고 $i \ne j$이면 $c_{ij} \ge 0$이다. $\partial_tw_i - d_i\operatorname{lap} w_i \ge f_i(v) - f_i(u)$이므로 (1)에 의해 $w \ge 0$이다.

**3의 증명.** $J(y_1, y_2) = (y_1, -y_2)$로 두고 $\tilde{K} = J(K)$, $\tilde{f} = J \circ f \circ J$라 하자. $\tilde{K}$는 볼록한 닫힌집합이고
$$
\begin{aligned}
\partial_2\tilde{f}_1(y) &= -(\partial_2f_1)(Jy) \ge 0, \\
\partial_1\tilde{f}_2(y) &= -(\partial_1f_2)(Jy) \ge 0
\end{aligned}
$$
이므로 $\tilde{f}$는 $\tilde{K}$에서 협력한다. $Ju$와 $Jv$는 $\tilde{f}$의 방정식(또는 부등식)을 만족하고 가정은 $Ju \le Jv$가 처음과 경계에서 성립한다는 말이다. (2)를 쓴다.

**4의 증명.** $B_0 = \sup_D |u(\cdot, 0) - v(\cdot, 0)|$이고 $\lambda > \mathcal{L}_R$라 하자. $e^{-\lambda t}|u - v|$의 상한 $\mu_0$이 $B_0$보다 크다고 하자. 모든 $i$, $\sigma \in \{1, -1\}$과 모든 점에서
$$
\Theta_{i,\sigma} = e^{-\lambda t}\sigma(u_i - v_i) - \varepsilon q
$$
의 상한을 $\mu_\varepsilon$이라 하면 $\varepsilon \to 0$일 때 $\mu_\varepsilon \to \mu_0$이고, $\varepsilon$이 작으면 $\mu_\varepsilon > B_0 \ge 0$이다. (1)의 증명에서처럼 이것은 최댓값이고, 그것을 갖는 점 $P = (p, t_0)$에서 $t_0 > 0$이며 $p \in D$이다. 면에서는 $\partial_\nu(u_i - v_i) = 0$이므로 $-\varepsilon \ge 0$이 되어 안 된다. 그 첨자를 $(k, \sigma)$, $\mu' = \mu_\varepsilon + \varepsilon q(p)$라 하면 $P$에서
$$
\sigma(u_k - v_k) = e^{\lambda t_0}\mu' = |u - v|
$$
이므로 $|f_k(u) - f_k(v)| \le \mathcal{L}_Re^{\lambda t_0}\mu'$이다. $P$에서 $\partial_t\Theta_{k,\sigma} \ge 0$, $\operatorname{lap}\Theta_{k,\sigma} \le 0$을 방정식에 넣으면 $\lambda\mu' \le dN\varepsilon + \mathcal{L}_R\mu'$이다. $\varepsilon \to 0$이면 $(\lambda - \mathcal{L}_R)\mu_0 \le 0$이 되어 모순이다. 그래서 $|u - v| \le B_0e^{\lambda t}$이고 $\lambda \to \mathcal{L}_R$로 보낸다.

**5의 증명.** 처음 값이 상수이므로 적분방정식의 해의 (5)의 (i)에 의해 해는 $x$에 따르지 않고 $w(x, t) = W(t)$, $W_i(t) = W_i(0) + \int_0^t \sum_j c_{ij}W_j$이다. $W_k(0) = 0$이고 $W_k$의 $0$에서의 오른쪽 미분계수는 $c_{kl} < 0$이므로 작은 $t > 0$에서 $W_k(t) < 0$이다. 보기에서는 $W_1 = 1$, $W_2(t) = -\int_0^t 1\,ds = -t$이다. (나)의 해는 그 제한이다.
:::

## 예시와 반례

:::example[경쟁하는 두 종을 상미분방정식 사이에 가두기]
[[classical-reaction-diffusion-systems|경쟁 모형]]에서 $K = [0, \infty)^2$이면 $\partial_2f_1 = -au \le 0$, $\partial_1f_2 = -\rho bv \le 0$이므로 (3)을 쓸 수 있습니다. $\mathbb{R}^n$에서 처음 값이
$$
\begin{gathered}
p_1 \le u(x, 0) \le P_1, \\
p_2 \le v(x, 0) \le P_2
\end{gathered}
$$
이고 $p_1, p_2 \ge 0$이라 합시다. $(U_1, V_1)$을 처음 값이 $(p_1, P_2)$인 상미분방정식의 해, $(U_2, V_2)$를 처음 값이 $(P_1, p_2)$인 해라 하면, 둘은 모든 시각에 있고 유계이며([[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]의 (5)) 공간에 따르지 않는 반응확산 방정식의 해이므로 모든 시각에
$$
\begin{gathered}
U_1(t) \le u(x, t) \le U_2(t), \\
V_2(t) \le v(x, t) \le V_1(t)
\end{gathered}
$$
입니다. 첫 종에게 가장 나쁜 짝과 가장 좋은 짝이 양쪽의 울타리입니다. 확산계수가 달라도 됩니다.
:::

:::example[서로 먹여 주는 두 물질]
$f_1(y) = -y_1 + y_2$, $f_2(y) = y_1 - y_2$이면 $\partial_2f_1 = \partial_1f_2 = 1$이므로 $\mathbb{R}^2$에서 협력합니다. 공간에 따르지 않는 해 가운데 처음 값이 $(1, 0)$인 것은 $\frac{1}{2}(1 + e^{-2t},\ 1 - e^{-2t})$이고, 처음 값이 $(1, 1)$인 것은 $(1, 1)$입니다. $(1, 0) \le (1, 1)$이고, 모든 시각에 두 성분 모두 앞의 것이 작거나 같습니다.
:::

:::counterexample[전염병 모형에는 순서가 없다]
[[classical-reaction-diffusion-systems|SIR 모형]]에서 $\partial_2f_1 = -\beta u \le 0$이고 $\partial_1f_2 = \beta v \ge 0$입니다. 두 부호가 다르므로 (2)도 (3)도 쓸 수 없습니다. 공간에 따르지 않는 두 해를 견주어 봅시다. 처음 값이 $(u, v) = (1, 0)$인 해는 변하지 않습니다. 처음 값이 $(1, 1)$인 해는 처음에 $(1, 0)$보다 크거나 같지만, $u' = -\beta < 0$이므로 곧 $u < 1$이 되어 첫 성분의 순서가 뒤집힙니다. 부호를 바꾼 순서로 보아도 안 됩니다. $(u, v)$가 $(1, 1)$과 $(\frac{1}{2}, 1)$인 두 점은 (3)의 순서로 견줄 수 있는데, 둘째 성분의 변화율은 $\beta - \gamma$와 $\frac{\beta}{2} - \gamma$입니다. 첫 종이 많은 쪽에서 둘째가 더 빨리 늘어나므로 그 순서도 깨집니다.
:::

## 확인 질문

:::check[(1)에서 대각선의 $c_{ii}$에는 왜 부호 조건이 없습니까?]
가장 작은 값을 갖는 성분 $k$에서 $c_{kk}w_k$의 크기는 그 성분 자신의 크기에 비례합니다. $e^{-\lambda t}$를 곱하고 $\lambda$를 크게 잡으면 이 항은 언제나 눌립니다. 다른 성분의 항 $c_{kj}w_j$는 다릅니다. $c_{kj} < 0$이면 $w_j$가 아주 큰 양수일 때 이 항은 $w_k$의 크기와 상관없이 큰 음수가 됩니다.
:::

:::check[성분이 하나이면 (4)는 무엇을 말합니까? 열방정식에서는 어떻습니까?]
$m = 1$이면 같은 방정식의 두 해의 차가 $e^{\mathcal{L}_Rt}$배를 넘어 벌어지지 않는다는 말입니다. 열방정식이면 $f = 0$이므로 $\mathcal{L}_R = 0$이고, 차의 상한은 처음보다 커지지 않습니다. 반응항이 벌리는 것 말고는 벌어질 일이 없습니다.
:::

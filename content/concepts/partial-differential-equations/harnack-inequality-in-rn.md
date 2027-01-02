---
title: ℝⁿ 의 하르나크 부등식
title_en: Harnack's Inequality in ℝⁿ
aliases: [하르나크 부등식, 진동의 감소, 위로 향한 조화함수의 족, Harnack inequality, oscillation decay, Harnack principle]
kind: theorem
field: partial-differential-equations
msc: ["31B05", "31B15", "35B45", "35J05"]
level: grad
summary: "공에서 0 이상인 조화함수의 값을 중심의 값의 배수로 위아래에서 누르고 그 상수가 가장 좋다는 것을 보인다. 여기서 콤팩트 집합 위의 비교, 둘마다 그 위에 하나가 더 있는 조화함수의 족의 상한이 조화함수라는 것, 반지름을 반으로 줄일 때 진동이 줄어드는 비율, 한쪽으로 유계인 조화함수가 상수라는 것을 끌어낸다."
requires: [open-ball, harmonic-function-in-rn, zero-derivative-on-connected-open-set, compact-space, uniform-convergence, harnack-inequality, poisson-kernel-of-a-ball, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, connected-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem in a Ball 소절의 Harnack's Inequality, laplace.tex:3036–3113"
    checked: original
    note: "출처의 정리가 (1)이고 상수가 같다. 증명도 핵의 분모를 삼각부등식으로 누르는 같은 길이다. 출처는 함수가 영역의 폐포까지 연속미분가능하다고 가정하고, 이 항목은 열린 공에서 조화이기만 하면 되도록 반지름을 줄였다가 되돌린다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "2.1절의 Theorem 2.1 과 Remark 2.2 (pp.26–27), 식 (2.3) (p.27), Corollary 2.3, Remark 2.4 (p.28)"
    checked: original
    note: "Theorem 2.1 은 반지름이 절반인 공에서 상한이 하한의 C 배 이하라는 꼴이고 C 는 차원만으로 정해지는 상수라고만 적는다. 이 항목의 (1)에 따르면 3ⁿ 이면 된다. 식 (2.3)은 반지름이 ρ < 1 인 공에서 상수가 (1 − ρ)의 −n 제곱의 크기라는 것이고, (1)의 상수가 이 크기이다. Corollary 2.3 은 진동이 줄어든다는 (5)이며, 조화함수에서 하한을 뺀 것에 하르나크 부등식을 한 번 쓴다. Remark 2.4 는 같은 결론을 줄어드는 비율 1/(C + 1) 로 다시 증명한다. 이 항목은 상한에서 뺀 것에도 써서 더 작은 비율을 얻는다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.3소절 Harnack’s inequality, Theorem 7.2.7 (pp.179–180), Corollary 7.2.8 (pp.180–181), Exercise 7.2.19 (p.181), Exercise 7.2.20, Exercise 7.2.22, Exercise 7.2.23, Exercise 7.2.24 (p.182); 7.2.4소절 Harnack’s principle, Theorem 7.2.9 (pp.182–183)"
    checked: original
    note: "평면의 경우이다. Theorem 7.2.7 이 n = 2 일 때의 (1)이고 반지름을 줄였다가 되돌리는 증명도 같다. Corollary 7.2.8 이 (3), Theorem 7.2.9 가 (4)에서 열에 관한 말이다. Exercise 7.2.22 는 n = 1 인 경우와 상수가 가장 좋다는 것, 7.2.24 는 (6)에 해당한다. 반례 '연결이 아닌 열린집합'과 '음수인 값을 가지는 조화함수'는 Exercise 7.2.19 와 7.2.20 이 묻는 것이고, 7.2.23 은 비고 '반지름이 가까워지면 상수가 커진다'와 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]], 콤팩트 집합은 [[compact-space|콤팩트 공간]]의 것이다. 함수가 $0$ 이상이라는 것은 정의역의 모든 점에서 값이 $0$ 이상이라는 뜻이다.

(1), (2), (5)에서 $p \in \mathbb{R}^n$이고 $R > 0$이다.

1. (**하르나크 부등식**) $u$가 $B(p, R)$ 위의 $0$ 이상인 조화함수이고 $x \in B(p, R)$, $r = \lVert x - p \rVert$이면
   $$
   \begin{gathered}
   u(x) \ge \frac{R^{n-2}(R - r)}{(R + r)^{n-1}}\,u(p), \\
   u(x) \le \frac{R^{n-2}(R + r)}{(R - r)^{n-1}}\,u(p)
   \end{gathered}
   $$
   이다. 따라서 $0 \le r < R$이면 $C(p, r)$의 모든 점 $x$, $y$에서
   $$
   u(x) \le \Bigl(\frac{R + r}{R - r}\Bigr)^n u(y)
   $$
   이고, $r = R/2$이면 $u(x) \le 3^n u(y)$이다.
2. (상수를 줄일 수 없다) $B(p, R)$ 위의 $0$ 이상인 조화함수 $u$로서 $u(p) = 1$이고, $0 \le r < R$인 모든 $r$에 대하여 $x = p + re_1$에서 (1)의 오른쪽 부등식이, $x = p - re_1$에서 왼쪽 부등식이 등식이 되는 것이 있다.
3. (콤팩트 집합 위에서) $U \subseteq \mathbb{R}^n$이 연결 열린집합이고 $K \subseteq U$가 콤팩트이면, $1$ 이상인 실수 $C$가 있어 $U$ 위의 $0$ 이상인 모든 조화함수 $u$와 $K$의 모든 점 $x$, $y$에서 $u(x) \le C\,u(y)$이다. $C$는 $u$에 따르지 않는다.
4. (**위로 향한 족**) $U \subseteq \mathbb{R}^n$이 공집합이 아닌 연결 열린집합이고, $\mathcal{F}$는 $U$ 위의 조화함수들의 공집합이 아닌 집합이라 하자. 모든 $u_1, u_2 \in \mathcal{F}$에 대하여 $U$에서 $u_1 \le w$, $u_2 \le w$인 $w \in \mathcal{F}$가 있다고 하자. $x \in U$에서 값의 집합 $\{u(x) : u \in \mathcal{F}\}$가 위로 유계이면 $H(x)$를 그 상한으로, 아니면 $H(x) = \infty$로 정한다. 다음 가운데 정확히 하나가 성립한다.
   - (i) $H$의 값은 모두 실수이고 $H$는 $U$ 위의 조화함수이다. 이때 콤팩트 집합 $K \subseteq U$와 $\varepsilon > 0$마다 $v \in \mathcal{F}$가 있어, $U$에서 $w \ge v$인 모든 $w \in \mathcal{F}$와 $K$의 모든 점에서 $w \le H \le w + \varepsilon$이다.
   - (ii) $U$의 모든 점에서 $H = \infty$이다. 이때 콤팩트 집합 $K \subseteq U$와 실수 $A$마다 $v \in \mathcal{F}$가 있어 $K$의 모든 점에서 $v \ge A$이다.

   특히 $U$ 위의 조화함수의 열 $(u_k)$가 모든 점에서 증가하고 한 점에서 $(u_k(x_0))$이 위로 유계이면, $(u_k)$는 $U$에 포함되는 모든 콤팩트 집합 위에서 어떤 조화함수로 [[uniform-convergence|고르게 수렴한다]].
5. (**진동의 감소**) $u$가 $B(p, R)$ 위의 유계인 조화함수이고, $S \subseteq B(p, R)$에서 $\operatorname{osc}_S u = \sup_S u - \inf_S u$라 하자. 그러면
   $$
   \begin{aligned}
   &\operatorname{osc}_{B(p, R/2)} u \\
   &\quad \le \frac{3^n - 1}{3^n + 1}\,\operatorname{osc}_{B(p, R)} u
   \end{aligned}
   $$
   이다.
6. (한쪽으로 유계인 조화함수) $\mathbb{R}^n$ 전체에서 조화인 $u$가 위로 유계이거나 아래로 유계이면 $u$는 상수함수이다.

$n = 2$이면 (1)의 상수는 $\frac{R - r}{R + r}$와 $\frac{R + r}{R - r}$이고 (1)–(3)은 평면의 [[harnack-inequality|하르나크 부등식]]이다. $n = 1$이면 (1)의 상수는 $1 - \frac{r}{R}$와 $1 + \frac{r}{R}$이다.
:::

:::english
Let $n$ be a natural number. $B(p, r)$ and $C(p, r)$ are the open and closed balls; harmonic functions, connected open sets and compact sets are those of the corresponding entries. A function is called nonnegative if its value is at least $0$ at every point of its domain.

In (1), (2) and (5), $p \in \mathbb{R}^n$ and $R > 0$.

1. (**Harnack's inequality**) If $u$ is a nonnegative harmonic function on $B(p, R)$, $x \in B(p, R)$ and $r = \lVert x - p \rVert$, then $\frac{R^{n-2}(R - r)}{(R + r)^{n-1}}u(p) \le u(x) \le \frac{R^{n-2}(R + r)}{(R - r)^{n-1}}u(p)$. Hence, for $0 \le r < R$ and all points $x$, $y$ of $C(p, r)$, $u(x) \le \bigl(\frac{R + r}{R - r}\bigr)^n u(y)$; for $r = R/2$ this is $u(x) \le 3^n u(y)$.
2. (The constants cannot be improved) There is a nonnegative harmonic function $u$ on $B(p, R)$ with $u(p) = 1$ such that for every $r$ with $0 \le r < R$ the right-hand inequality of (1) is an equality at $x = p + re_1$ and the left-hand one is an equality at $x = p - re_1$.
3. (On compact sets) If $U \subseteq \mathbb{R}^n$ is a connected open set and $K \subseteq U$ is compact, there is a real $C \ge 1$ such that $u(x) \le C\,u(y)$ for all nonnegative harmonic functions $u$ on $U$ and all points $x$, $y$ of $K$. The constant $C$ does not depend on $u$.
4. (**Upward directed families**) Let $U \subseteq \mathbb{R}^n$ be a nonempty connected open set and $\mathcal{F}$ a nonempty set of harmonic functions on $U$. Suppose that for all $u_1, u_2 \in \mathcal{F}$ there is $w \in \mathcal{F}$ with $u_1 \le w$ and $u_2 \le w$ on $U$. For $x \in U$ let $H(x)$ be the supremum of the set $\{u(x) : u \in \mathcal{F}\}$ if that set is bounded above, and $H(x) = \infty$ otherwise. Exactly one of the following holds.
   - (i) All values of $H$ are real and $H$ is harmonic on $U$. In this case, for every compact set $K \subseteq U$ and every $\varepsilon > 0$ there is $v \in \mathcal{F}$ such that $w \le H \le w + \varepsilon$ at all points of $K$ for every $w \in \mathcal{F}$ with $w \ge v$ on $U$.
   - (ii) $H = \infty$ at every point of $U$. In this case, for every compact set $K \subseteq U$ and every real $A$ there is $v \in \mathcal{F}$ with $v \ge A$ at all points of $K$.

   In particular, if a sequence $(u_k)$ of harmonic functions on $U$ is increasing at every point and $(u_k(x_0))$ is bounded above at one point $x_0$, then $(u_k)$ converges uniformly on every compact set contained in $U$ to some harmonic function.
5. (**Decay of oscillation**) Let $u$ be a bounded harmonic function on $B(p, R)$ and write $\operatorname{osc}_S u = \sup_S u - \inf_S u$ for $S \subseteq B(p, R)$. Then $\operatorname{osc}_{B(p, R/2)} u \le \frac{3^n - 1}{3^n + 1}\operatorname{osc}_{B(p, R)} u$.
6. (Harmonic functions bounded on one side) If $u$ is harmonic on all of $\mathbb{R}^n$ and is bounded above or bounded below, then $u$ is constant.

For $n = 2$ the constants in (1) are $\frac{R - r}{R + r}$ and $\frac{R + r}{R - r}$, and (1)–(3) are Harnack's inequality in the plane. For $n = 1$ the constants in (1) are $1 - \frac{r}{R}$ and $1 + \frac{r}{R}$.
:::

## 직관

온도가 어디서도 $0$ 아래로 내려가지 않는 공 모양의 방에서, 중심의 온도만 알아도 다른 곳의 온도를 꽤 알 수 있습니다. 중심의 온도는 표면 온도의 평균이므로, 중심이 미지근하면 표면에 아주 뜨거운 곳이 넓게 있을 수 없습니다. 안쪽의 점 $x$의 온도도 표면 온도의 평균인데 무게만 다릅니다. 그 무게가 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]이고, $x$가 표면에서 떨어져 있으면 무게가 너무 크지도 작지도 않습니다. 무게의 가장 큰 값과 가장 작은 값이 그대로 (1)의 상수입니다.

음수를 허락하면 이런 비교는 무너집니다. 중심의 값이 $0$인데 다른 곳의 값이 얼마든지 큰 조화함수가 있습니다.

(4)는 해를 만드는 데 쓰는 꼴입니다. 조화함수를 여럿 모아 점마다 상한을 잡으면 대개 꺾인 함수가 나옵니다. 그런데 모은 것 가운데 어느 둘을 골라도 그 둘보다 큰 것이 다시 안에 있으면, 한 점에서 상한에 거의 닿은 함수 하나가 콤팩트 집합 전체에서도 상한에 거의 닿습니다. 두 함수의 차가 $0$ 이상인 조화함수이므로 (3)이 한 점의 차로 나머지의 차를 누르기 때문입니다.

## 증명

:::idea
열린 공의 표면에서는 $u$가 정해지지 않으므로 반지름이 조금 작은 공에서 푸아송 적분을 쓰고 반지름을 되돌립니다. (3)은 비교할 수 있는 점들이 열린집합을 이룬다는 것과 연결을 쓰고, (4)–(6)은 $0$ 이상이 되도록 만든 차에 앞의 부등식을 씁니다.
:::

:::hint
$\lVert x - p \rVert = r$이고 $y$가 반지름 $R'$인 구면의 점이면 $\lVert x - y \rVert$는 어떤 두 수 사이에 있습니까?
:::

:::hint
(4)에서 $v \in \mathcal{F}$를 하나 고정하고, $w \ge v$인 $w$만 생각해 보십시오. $w - v$는 어떤 함수입니까?
:::

:::hint
(5)에서는 $u - \inf u$와 $\sup u - u$가 모두 $0$ 이상인 조화함수입니다.
:::

:::proof
**(1).** $r < R' < R$이라 하자. $u$는 $C(p, R')$에서 연속이고 $B(p, R')$에서 조화이므로 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (2)에 의해 $z = x - p$에서
$$
u(x) = \mathsf{m}\bigl(u(p + R'\omega)\operatorname{Poi}_{R'}(z, \omega)\bigr)
$$
이다. $\omega$가 단위구면의 점이면 $R' - r \le \lVert z - R'\omega \rVert \le R' + r$이므로
$$
\begin{aligned}
\frac{R'^{\,n-2}(R' - r)}{(R' + r)^{n-1}} &\le \operatorname{Poi}_{R'}(z, \omega) \\
&\le \frac{R'^{\,n-2}(R' + r)}{(R' - r)^{n-1}}
\end{aligned}
$$
이다. $u \ge 0$을 곱하고 평균을 잡는다. [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (1)에 의해 부등식이 지켜지고, [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)에 의해 $\mathsf{m}(u(p + R'\omega)) = u(p)$이다. $R' \to R$로 보내면 첫 부등식을 얻는다.

왼쪽 상수는 $r$가 커지면 작아지고 오른쪽 상수는 커지므로, $C(p, r)$의 모든 점에서 $r$에서의 두 상수로 누를 수 있다. 두 상수의 비가 $\bigl(\frac{R + r}{R - r}\bigr)^n$이다.

**(2).** $u(x) = \operatorname{Poi}_R(x - p, e_1)$로 둔다. 공의 푸아송 핵의 (1)에 의해 $0$ 이상인 조화함수이고 $u(p) = 1$이다. $x = p \pm re_1$에서 $\lVert x - p - Re_1 \rVert = R \mp r$이므로 $u(x) = R^{n-2}(R^2 - r^2)/(R \mp r)^n$이고, 이것이 (1)의 두 상수이다.

**(3).** $K = \emptyset$이면 $C = 1$로 둔다. $a \in K$라 하자. 자연수 $m$마다 $V_m$을, $U$ 위의 $0$ 이상인 모든 조화함수 $u$에서 $u(x) \le m\,u(a)$이고 $u(a) \le m\,u(x)$인 $x \in U$ 전체의 집합이라 하자. $m \le m'$이면 $V_m \subseteq V_{m'}$이다. $V_m$의 내부를 모든 $m$에 걸쳐 합한 열린집합을 $W$라 하자.

$q \in U$이고 $B(q, 2s) \subseteq U$라 하자. $B(q, s)$의 점 $z$가 어떤 $V_m$에 들면, (1)에 의해 $B(q, s)$의 모든 점 $y$에서 $u(y) \le 3^nu(z)$이고 $u(z) \le 3^nu(y)$이므로 $B(q, s) \subseteq V_{3^nm}$이고 $B(q, s) \subseteq W$이다. 따라서 $q \notin W$이면 $B(q, s)$는 어떤 $V_m$과도 만나지 않으므로 $W$와 만나지 않는다. 곧 $W$와 $U - W$는 모두 열린집합이다. 또 $a \in V_1$이므로 $q = a$, $z = a$로 두면 $a \in W$이다. $U$가 연결이므로 [[connected-space|연결공간]]의 (1)에 의해 $W = U$이다.

$K$는 콤팩트이고 $V_1, V_2, \dots$의 내부들로 덮이므로 유한 개로 덮인다. 내부들은 $m$과 함께 커지므로 $K \subseteq V_m$인 $m$이 있고, $K$의 점 $x$, $y$에서 $u(x) \le m\,u(a) \le m^2u(y)$이다. $C = m^2$으로 둔다.

**(4).** $a \in U$에서 $H(a)$가 실수라 하자. $K \subseteq U$가 콤팩트이고 $\varepsilon > 0$이면, $K \cup \{a\}$에 (3)을 써서 얻은 상수를 $C$라 하고 $v(a) > H(a) - \varepsilon/C$인 $v \in \mathcal{F}$를 잡는다. $w \in \mathcal{F}$가 $w \ge v$이면 $w - v$는 $0$ 이상인 조화함수이고 $(w - v)(a) < \varepsilon/C$이므로 $K$에서
$$
v \le w \le v + \varepsilon
$$
이다. $u \in \mathcal{F}$이면 $u$와 $v$보다 크거나 같은 $w \in \mathcal{F}$가 있으므로 $K$에서 $u \le w \le v + \varepsilon$이다. 상한을 잡으면 $K$에서 $v \le H \le v + \varepsilon$이고, $H$는 $K$에서 실수이다. $w \ge v$인 $w \in \mathcal{F}$에서는 $w \le H \le v + \varepsilon \le w + \varepsilon$이다. $K$는 아무 콤팩트 집합이므로 $H$의 값은 $U$의 모든 점에서 실수이다.

$q \in U$이고 $C(q, \rho) \subseteq U$라 하자. 방금의 것을 $K = C(q, \rho)$에 쓰면 $C(q, \rho)$에서 $v \le H \le v + \varepsilon$인 조화함수 $v$가 있다. $v$가 연속이므로 $q$에 가까운 $x$에서 $|H(x) - H(q)| \le |v(x) - v(q)| + \varepsilon \le 2\varepsilon$이다. $\varepsilon$은 임의이므로 $H$는 연속이다. 또 $0 < s \le \rho$이면 $H(q)$와 $v(q)$의 차, $M_{H,q}(s)$와 $M_{v,q}(s)$의 차가 모두 $\varepsilon$ 이하이고 $v(q) = M_{v,q}(s)$이므로 $|H(q) - M_{H,q}(s)| \le 2\varepsilon$이다. 따라서 $H(q) = M_{H,q}(s)$이고, 공의 푸아송 핵의 (4)에 의해 $H$는 조화이다.

이제 $H$가 어느 점에서도 실수가 아니라 하고 $K \subseteq U$가 콤팩트, $A$가 실수라 하자. $K = \emptyset$이면 아무 $v$나 된다. $K \ne \emptyset$이면 $a \in K$와 $v_0 \in \mathcal{F}$를 고정한다. $v_0$은 $K$에서 아래로 유계이므로 $K$에서 $v_0 \ge A - L$인 $L > 0$이 있다. $K$에 대한 (3)의 상수를 $C$라 하자. $H(a) = \infty$이므로 $v_1(a) \ge v_0(a) + CL$인 $v_1 \in \mathcal{F}$가 있고, $v_0$과 $v_1$보다 크거나 같은 $v \in \mathcal{F}$가 있다. $v - v_0$은 $0$ 이상인 조화함수이고 $(v - v_0)(a) \ge CL$이므로 $K$에서 $v - v_0 \ge L$이고 $v \ge A$이다.

증가하는 열에서는 $\mathcal{F} = \{u_k : k \in \mathbb{N}\}$으로 둔다. 둘 가운데 번호가 큰 것이 둘보다 크거나 같으므로 가정이 성립하고, $H(x_0)$이 실수이므로 (i)이다. $K$와 $\varepsilon$에 대한 $v$가 $u_N$이면 $k \ge N$인 모든 $k$와 $K$의 모든 점에서 $u_k \le H \le u_k + \varepsilon$이다.

**(5).** $m$, $M$을 $B(p, R)$에서 $u$의 하한과 상한, $m'$, $M'$을 $B(p, R/2)$에서의 하한과 상한이라 하고 $c = 3^n$으로 둔다. $u - m$과 $M - u$는 $B(p, R)$에서 $0$ 이상인 조화함수이므로 (1)에 의해
$$
\begin{gathered}
M' - m \le c(m' - m), \\
M - m' \le c(M - M')
\end{gathered}
$$
이다. 더하면 $(M - m) + (M' - m') \le c(M - m) - c(M' - m')$이므로 $(c + 1)(M' - m') \le (c - 1)(M - m)$이다.

**(6).** $u$ 대신 $-u$를 생각하면 되므로 $u \ge \beta$라 하자. $p, x \in \mathbb{R}^n$이고 $r = \lVert x - p \rVert$이면, $r < R$인 모든 $R$에서 $u - \beta$에 (1)을 쓸 수 있다. $R \to \infty$일 때 두 상수가 모두 $1$로 가므로 $u(x) - \beta = u(p) - \beta$이다.

**$n = 2$와 $n = 1$.** $n = 2$이면 $R^{n-2} = 1$이고 $(R \pm r)^{n-1} = R \pm r$이다. $n = 1$이면 $(R \pm r)^{n-1} = 1$이고 상수는 $R^{-1}(R \mp r)$이다.
:::

## 예시와 반례

:::example[중심의 온도로 다른 곳의 온도 어림하기]
반지름이 $10$인 공 모양의 방($n = 3$)에서 온도가 정상 상태이고 어디서나 $0$도 이상이며 중심이 $20$도라 합시다. 중심에서 $5$만큼 떨어진 곳의 온도는 얼마일 수 있을까요? (1)에서 $R = 10$, $r = 5$로 두면
$$
\begin{aligned}
\frac{10 \cdot 5}{15^2} \cdot 20 &= \frac{40}{9} \le u(x) \\
&\le \frac{10 \cdot 15}{5^2} \cdot 20 = 120
\end{aligned}
$$
입니다. 범위가 넓어 보이지만 (2)에 의해 더 좁힐 수 없습니다. 중심에서 $1$만큼 떨어진 곳이라면 같은 식이 $20 \cdot \frac{90}{121} \approx 14.9$와 $20 \cdot \frac{110}{81} \approx 27.2$를 줍니다.
:::

:::example[진동의 감소를 되풀이하기]
$n = 2$이면 (5)의 비율은 $\frac{8}{10}$입니다. $|u| \le 1$이면 $B(p, R)$에서의 진동은 $2$ 이하이고, 반지름을 반으로 줄이는 일을 $k$번 하면 $B(p, 2^{-k}R)$에서의 진동은 $2 \cdot (0.8)^k$ 이하입니다. $n = 1$이면 비율은 $\frac{1}{2}$이고, 일차함수에서는 등식입니다.
:::

:::counterexample[음수인 값을 가지는 조화함수]
$n \ge 1$에서 $u(x) = x_1$은 $B(0, 1)$에서 조화이고 $u(0) = 0$이지만 $u(\frac{1}{2}e_1) = \frac{1}{2}$입니다. 중심의 값의 어떤 배수도 다른 곳의 값을 누르지 못합니다.
:::

:::counterexample[연결이 아닌 열린집합]
$U = B(0, 1) \cup B(3e_1, 1)$에서 첫째 공에서 $1$, 둘째 공에서 $0$인 함수는 $0$ 이상인 조화함수입니다. $K = \{0, 3e_1\}$에서 $u(0) \le C\,u(3e_1)$인 $C$는 없으므로 (3)이 성립하지 않습니다. 첫째 공에서 값이 $k$, 둘째 공에서 $0$인 함수 $u_k$의 열은 증가하지만 상한은 한 공에서만 $\infty$입니다. (4)에서도 연결이 필요합니다.
:::

:::counterexample[위로 향하지 않은 족]
$\mathbb{R}^n$ 위의 두 조화함수 $x_1$과 $-x_1$만으로 된 족의 상한은 $|x_1|$이고 조화가 아닙니다. 둘보다 크거나 같은 것이 족 안에 없기 때문입니다.
:::

:::remark[반지름이 가까워지면 상수가 커진다]
$r \to R$이면 $n \ge 2$에서 (1)의 오른쪽 상수는 한없이 커지고 왼쪽 상수는 $0$으로 갑니다. 그래서 (3)의 $K$를 $U$ 전체로 바꿀 수 없는 경우가 있습니다. (2)의 함수가 $U = B(p, R)$에서 그 예입니다.
:::

## 확인 질문

:::check[공에서 $0$ 이상인 조화함수가 중심에서 $0$이면 어떤 함수입니까?]
(1)의 오른쪽 부등식에서 $u(x) \le 0$이므로 모든 점에서 $0$입니다.
:::

:::check[(4)의 증명에서 함수의 열을 고르지 않고도 되는 까닭은 무엇입니까?]
$\varepsilon$마다 한 점 $a$에서 상한에 가까운 $v$ 하나만 있으면 $K$ 전체에서 $H$와의 차가 $\varepsilon$ 이하입니다. 연속과 평균값 성질은 $\varepsilon$ 하나마다 $v$ 하나를 써서 확인하므로, $\varepsilon = 1, \frac{1}{2}, \frac{1}{3}, \dots$에 대한 $v$를 한꺼번에 골라 열로 만들 필요가 없습니다.
:::

---
title: 랙스–올레이닉 공식
title_en: The Lax–Oleinik Formula
aliases: [랙스-올레이닉 공식, 락스–올레이닉 공식, 볼록 유량의 해의 공식, Lax-Oleinik formula, explicit formula for scalar conservation laws]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35L67", "49L10"]
level: grad
summary: 유량함수의 이계도함수가 양수로 아래에서 눌릴 때, 유계인 초깃값의 엔트로피 해를 공식으로 적는다. 초깃값의 적분에 호프–랙스 공식을 쓰고 그 최소점에서 나온 직선의 기울기를 읽으면 해의 값이 된다. 시각마다 오르는 기울기가 시각에 반비례하여 눌리고, 점마다 계산할 수 있다.
requires: [hopf-lax-formula, semiconcavity-of-the-hopf-lax-formula, integrable-functions-continuous-in-time, entropy-solution, weak-solution-of-a-conservation-law, one-sided-lipschitz-condition, l1-contraction-for-entropy-solutions, mollification-of-integrable-functions, strongly-convex-function, strong-convexity-and-the-conjugate, convexity-by-derivatives, higher-derivative, derivative-of-inverse-function, mean-value-theorem, intermediate-value-theorem, fundamental-theorem-of-calculus-second-form, monotone-implies-integrable, riemann-integral-as-limit-of-riemann-sums, darboux-sums, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, continuous-on-compact-is-uniformly-continuous, countably-infinite-set, rationals-are-countable, rationals-are-dense]
proof: full
sources:
  - ref: caginalp-minimization-solutions
    loc: "2절, Theorem 2.2 (p.3), 식 (7), (2.11), Theorem 2.5, 2.6 (p.4), Theorem 2.8 과 증명 (p.4–5), 3절의 Theorem 3.10 (p.14), 4절의 Theorem 4.1 (p.14–15), Lemma 4.4 (p.15–16), Theorem 4.5 (p.16), Theorem 4.9 (p.18–19)"
    checked: original
    note: "고른 볼록성과 초선형성 아래 최소점의 단조, 최소점으로 적은 공식, 한쪽 부등식, 엔트로피 해라는 것을 교과서를 가리키며 증명 없이 적는다. 이 항목의 공식과 (1), (3), (6)이 이에 해당한다. 이 항목은 리만 적분으로 정한 부류에서 적고, 최소점이 여럿인 점에서는 가장 큰 것을 쓴다. 가장 큰 최소점을 쓰는 것은 출처의 4절과 같다. Theorem 2.8 은 초깃값 함수가 C¹ 이고 최소점이 하나일 때 최소점에서의 값을 식으로 적고 증명하며, (2)의 (iii)에 해당한다. 4절은 꺾은선인 해밀토니안에서 가장 큰 최소점이 자리에 대하여 단조라는 것을 쌍대 함수의 볼록 부등식으로 증명하며 (1)과 같은 내용이다. 이 항목은 고르게 볼록한 유량함수에서 나머지까지 증명을 이 사이트에서 썼다."
  - ref: bec-khanin-burgers-turbulence
    loc: "2.1절, 식 (2.9) (p.5), 2.4.2절 (p.7)"
    checked: original
    note: "버거스 방정식에서 점성이 사라질 때 퍼텐셜이 초기 퍼텐셜에서 이차식을 뺀 것의 최댓값으로 주어진다는 식을 견주었다. 부호의 약속이 달라 최솟값 대신 최댓값이 나온다. 2.4.2절은 처음 자리를 나중 자리로 보내는 사상의 단조를 최댓값을 빨리 구하는 데 쓴다고 설명하며, 1차원에서는 (1)에 해당한다."
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Theorem Shock_EUth (800–829행)"
    checked: original
    note: "출처는 초깃값이 유계이고 그 값의 범위에서 유량함수의 이계도함수가 양수일 때, 초깃값의 상한을 넘지 않고 올라가는 기울기가 C/y 이하인 해가 있으며, 시각에 따라 적분의 뜻으로 이어지는 그런 해는 하나라는 것을 적는다. 시각이 y 이다. (2)의 (ii), (3), (6)과 (7)의 범위에 대한 가정이 이에 해당한다. 이 항목은 상수를 1/θ 로 적고 유일성을 엔트로피 해의 부류에서 말한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$E_\infty$, $G_\infty$, $\mathfrak{B}_\infty$, 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이다. $F : \mathbb{R} \to \mathbb{R}$는 [[higher-derivative|두 번 연속미분가능]]하고, 양수 $\theta$가 있어 모든 실수 $s$에서 $F''(s) \ge \theta$이다. $\alpha < \beta$는 실수이고 $f : \mathbb{R} \to [\alpha, \beta]$는 상자마다 적분가능하다. $\Lambda = \max_{[\alpha, \beta]} |F'|$로 둔다.

$F'$은 순증가하는 연속함수이고 그 값 전체는 $\mathbb{R}$이다. 그 역함수를 $\Theta : \mathbb{R} \to \mathbb{R}$로 쓴다. $\Theta$는 연속미분가능하고 $\tfrac{1}{\theta}$-립시츠이다. 또
$$
\begin{aligned}
h(y) &= \int_0^y f, \\
\mathsf{L}(q) &= \max_{p \in \mathbb{R}} \bigl(pq - F(p)\bigr)
\end{aligned}
$$
로 둔다. $h$는 립시츠이고 $F$는 볼록이며 초선형이므로, $n = 1$이고 해밀토니안이 $F$, 초깃값이 $h$인 [[hopf-lax-formula|호프–랙스 공식]]을 쓸 수 있다. 그 함수를 $w : E_\infty \to \mathbb{R}$라 하면 $t > 0$에서
$$
w(x, t) = \min_{y \in \mathbb{R}} \Bigl\{t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + h(y)\Bigr\}
$$
이다. 최솟값을 이루는 $y$, 곧 $(x, t)$의 최소점 전체는 공집합이 아닌 콤팩트 집합이다. 그 가장 작은 원소를 $y^-(x, t)$, 가장 큰 원소를 $y^+(x, t)$로 쓴다.

**랙스–올레이닉 공식.** $u : E_\infty \to \mathbb{R}$를 $u(x, 0) = f(x)$와 $t > 0$에서
$$
u(x, t) = \Theta\Bigl(\frac{x - y^+(x, t)}{t}\Bigr)
$$
로 정한다. 이 식을 **랙스–올레이닉 공식**이라 하고, $u$를 $F$와 $f$의 **랙스–올레이닉 함수**라 부르기로 한다.

다음이 성립한다.

1. (최소점의 단조) $t > 0$이고 $x_1 < x_2$이면 $y^+(x_1, t) \le y^-(x_2, t)$이다.
2. (최소점에서의 값) $t > 0$이고 $y$가 $(x, t)$의 최소점이며 $p = \Theta((x - y)/t)$라 하자.
   - (i) 모든 $\delta > 0$에서 $f$의 $[y - \delta, y]$에서의 하한은 $p$ 이하이고, $[y, y + \delta]$에서의 상한은 $p$ 이상이다.
   - (ii) $\alpha \le p \le \beta$이고 $tF'(\alpha) \le x - y \le tF'(\beta)$이다. 특히 $u$의 값은 모두 $[\alpha, \beta]$에 들고 $|x - y| \le \Lambda t$이다.
   - (iii) $f$가 $y$에서 연속이면 $p = f(y)$이고 $x = y + tF'(f(y))$이다.
3. (한쪽 기울기) $t > 0$이고 $x_1 < x_2$이면
   $$
   u(x_2, t) - u(x_1, t) \le \frac{x_2 - x_1}{\theta t}
   $$
   이다.
4. (적분하면 $w$) $t \ge 0$이면 $u(\cdot, t)$는 상자마다 적분가능하고, 모든 $a \le b$에서
   $$
   \int_a^b u(x, t)\,dx = w(b, t) - w(a, t)
   $$
   이다.
5. (연속인 점) $t > 0$이고 $y^-(x, t) = y^+(x, t)$이면 $u$는 점 $(x, t)$에서 두 변수의 함수로 연속이다. 시각 $t > 0$과 양수 $R$, $c$를 정하면 $|x| \le R$이고 $y^+(x, t) - y^-(x, t) \ge c$인 $x$는 유한 개이다. 따라서 $y^-(x, t) < y^+(x, t)$인 $x$ 전체는 [[countably-infinite-set|가산]]이다.
6. (**엔트로피 해**) $u \in \mathfrak{B}_\infty$이고, $u$는 초깃값이 $f$인 $E_\infty$ 위의 $F$의 엔트로피 해이다. 초깃값이 $f$와 거의 같은 $E_\infty$ 위의 엔트로피 해는 모두 $u$와 거의 같다.
7. (값의 범위만 중요하다) $F_1 : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하고 $[\alpha, \beta]$에서만 $F_1'' \ge \theta$라 하자. 위의 가정을 만족하고 $[\alpha, \beta]$에서 $F = F_1$인 $F$가 있고, 그 $F$와 $f$의 랙스–올레이닉 함수는 $F_1$의 엔트로피 해이다.
8. (오목한 유량함수) $F_1 : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하고 모든 $s$에서 $F_1''(s) \le -\theta$라 하자. $F(s) = -F_1(-s)$는 위의 가정을 만족하고, $F$와 $-f$의 랙스–올레이닉 함수를 $v$라 하면 $-v$는 초깃값이 $f$인 $F_1$의 엔트로피 해이다.
:::

:::english
$E_\infty$, $G_\infty$, $\mathfrak{B}_\infty$ and "almost equal" are those of the item on bounded functions continuous in time, and entropy solutions are those of the item on entropy pairs and entropy solutions. Let $F : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable with $F''(s) \ge \theta$ for all $s$, where $\theta > 0$. Let $\alpha < \beta$ be real, let $f : \mathbb{R} \to [\alpha, \beta]$ be integrable on every box, and put $\Lambda = \max_{[\alpha, \beta]} |F'|$.

$F'$ is a strictly increasing continuous function onto $\mathbb{R}$; write $\Theta : \mathbb{R} \to \mathbb{R}$ for its inverse, which is continuously differentiable and $\tfrac{1}{\theta}$-Lipschitz. Put $h(y) = \int_0^y f$ and $\mathsf{L}(q) = \max_{p \in \mathbb{R}}(pq - F(p))$. Since $h$ is Lipschitz and $F$ is convex and superlinear, the Hopf–Lax formula applies with $n = 1$, Hamiltonian $F$ and initial value $h$. Let $w : E_\infty \to \mathbb{R}$ be the resulting function, so that $w(x, t) = \min_y \{t\,\mathsf{L}((x - y)/t) + h(y)\}$ for $t > 0$. The set of minimizers for $(x, t)$ is a nonempty compact set; let $y^-(x, t)$ and $y^+(x, t)$ be its least and greatest elements.

**Lax–Oleinik formula.** Define $u : E_\infty \to \mathbb{R}$ by $u(x, 0) = f(x)$ and $u(x, t) = \Theta((x - y^+(x, t))/t)$ for $t > 0$. This is the **Lax–Oleinik formula**, and we call $u$ the **Lax–Oleinik function** of $F$ and $f$. The following hold.

1. (Monotonicity of minimizers) If $t > 0$ and $x_1 < x_2$, then $y^+(x_1, t) \le y^-(x_2, t)$.
2. (Values at minimizers) Let $t > 0$, let $y$ be a minimizer for $(x, t)$ and $p = \Theta((x - y)/t)$. (i) For every $\delta > 0$ the infimum of $f$ on $[y - \delta, y]$ is at most $p$ and the supremum of $f$ on $[y, y + \delta]$ is at least $p$. (ii) $\alpha \le p \le \beta$ and $tF'(\alpha) \le x - y \le tF'(\beta)$. In particular all values of $u$ lie in $[\alpha, \beta]$ and $|x - y| \le \Lambda t$. (iii) If $f$ is continuous at $y$, then $p = f(y)$ and $x = y + tF'(f(y))$.
3. (One-sided slope) If $t > 0$ and $x_1 < x_2$, then $u(x_2, t) - u(x_1, t) \le \frac{x_2 - x_1}{\theta t}$.
4. (Its integral is $w$) For $t \ge 0$, $u(\cdot, t)$ is integrable on every box and $\int_a^b u(x, t)\,dx = w(b, t) - w(a, t)$ for all $a \le b$.
5. (Points of continuity) If $t > 0$ and $y^-(x, t) = y^+(x, t)$, then $u$ is continuous at $(x, t)$ as a function of two variables. For fixed $t > 0$ and positive $R$, $c$, only finitely many $x$ satisfy $|x| \le R$ and $y^+(x, t) - y^-(x, t) \ge c$. Hence the set of $x$ with $y^-(x, t) < y^+(x, t)$ is countable.
6. (**Entropy solution**) $u \in \mathfrak{B}_\infty$, and $u$ is an entropy solution of $F$ on $E_\infty$ with initial value $f$. Every entropy solution on $E_\infty$ whose initial value is almost equal to $f$ is almost equal to $u$.
7. (Only the range of values matters) Let $F_1 : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable with $F_1'' \ge \theta$ only on $[\alpha, \beta]$. There is an $F$ satisfying the assumptions above with $F = F_1$ on $[\alpha, \beta]$, and the Lax–Oleinik function of this $F$ and $f$ is an entropy solution of $F_1$.
8. (Concave fluxes) Let $F_1 : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable with $F_1''(s) \le -\theta$ for all $s$. Then $F(s) = -F_1(-s)$ satisfies the assumptions above, and if $v$ is the Lax–Oleinik function of $F$ and $-f$, then $-v$ is an entropy solution of $F_1$ with initial value $f$.
:::

## 직관

보존법칙 $\partial_2 u + \partial_1(F(u)) = 0$의 해를 $x$로 적분한 함수를 $w$라 하면 $w$는 해밀턴–야코비 방정식 $\partial_2 w + F(\partial_1 w) = 0$을 만족할 것입니다. 이 방정식의 해는 [[hopf-lax-formula|호프–랙스 공식]]으로 이미 적었습니다. 그러니 그 식을 $x$로 미분하면 보존법칙의 해가 나와야 합니다. 최솟값을 미분할 때는 최소점 $y$를 고정하고 앞의 항만 미분하면 되고, $\mathsf{L}' = \Theta$이므로 $\Theta((x - y)/t)$가 나옵니다.

(2)의 (iii)은 이 식을 특성직선의 말로 옮깁니다. $(x, t)$에는 여러 점에서 나온 특성직선이 모일 수 있습니다. 공식은 그 가운데 비용이 가장 적은 직선 하나를 고르고, 그 직선이 싣고 온 값 $f(y)$를 씁니다. 최소점이 둘이면 그 자리에서 해가 뜁니다. $y^+$를 고른 것은 값을 하나로 정하려는 약속이고, $y^-$를 골라도 거의 같은 함수를 얻습니다.

(1)은 고른 직선들이 서로 가로지르지 않는다는 말입니다. 그래서 $x$가 커질 때 $y$는 뒤로 가지 않고, $(x - y)/t$는 $x/t$보다 빨리 커질 수 없습니다. 이것이 (3)입니다. 해가 내려가며 뛰는 것은 막지 않지만 올라가는 기울기는 $\tfrac{1}{\theta t}$로 눌립니다. 초깃값이 얼마나 거칠어도 그렇고, 시각이 지날수록 더 눌립니다. $w$의 말로 하면 이것은 [[semiconcavity-of-the-hopf-lax-formula|호프–랙스 공식의 반오목성]]의 (3)의 (ii), 곧 반오목 함수의 기울기는 제한된 만큼만 커진다는 사실입니다.

:::figure{name="lax-oleinik-formula" alt="위 그림에서 꼭짓점이 1.5에 있는 포물선이 h의 그래프에 0.5와 1.5의 두 점에서 닿는다. 아래 그림은 시각 1의 해로, 0에서 1까지 비스듬히 오르고 x = 1.5에서 1로부터 0으로 뛴다."}
$F(s) = \frac{1}{2}s^2$이고 $f$가 $[0, 1)$에서 $1$, 나머지에서 $0$일 때입니다. 꼭짓점이 $x$ 위에 있는 포물선 $z = m - \frac{(x - y)^2}{2t}$를 점선으로 그린 자리에서 $h$의 그래프에 닿을 때까지 올립니다. 닿는 점(초록 점)이 최소점, 꼭짓점의 높이가 $w(x, t)$이고, 닿는 점에서 포물선의 기울기 $\frac{x - y}{t}$가 아래 그림의 $u(x, t)$입니다. 두 점에 함께 닿는 $x$에서 해가 뜁니다.
:::

## 증명

:::idea
(1)은 $\mathsf{L}$의 순볼록성으로 네 점의 값을 비교한 것이고, (3)과 (5)는 (1)에서 나온다. (4)는 이웃한 두 점의 최소점을 서로 바꾸어 넣은 부등식을 더한 것이다. (6)에서는 같은 일을 시각에 대해 한다. $w$의 시각에 대한 차분이 이웃한 두 시각의 $F(u)$ 사이에 놓이므로, 평행이동의 연속으로 극한을 잡으면 약한 해의 식이 된다. 엔트로피 조건은 (3)이 준다.
:::

:::hint
(1)에서 $y_1 > y_2$인 최소점이 있다고 하고, $x_1$에는 $y_2$를, $x_2$에는 $y_1$을 넣은 값과 견주어 보세요.
:::

:::hint
(6)에서 $c$를 고정하고 $\tau$의 함수 $\tau\,\mathsf{L}(c/\tau)$를 미분하면 $-F(\Theta(c/\tau))$가 나옵니다.
:::

:::proof
$t > 0$일 때
$$
\Psi(x, t, y) = t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + h(y)
$$
로 쓴다.

**준비.** $s' < s$이면 [[mean-value-theorem|평균값 정리]]에 의해 $F'(s) - F'(s') \ge \theta(s - s')$이다. 따라서 $F'$은 순증가하고 위로도 아래로도 유계가 아니며, 연속이므로 모든 실수를 값으로 갖는다([[intermediate-value-theorem|사잇값 정리]]). $\Theta$는 이 부등식에 의해 $\tfrac{1}{\theta}$-립시츠이고, [[derivative-of-inverse-function|역함수의 미분법]]의 (2)에 의해 연속미분가능하다. $F$는 $\theta$-강볼록이고([[strongly-convex-function|강볼록 함수]]의 (3)), 같은 항목의 (2)의 (i)에 의해 $F(p) \ge F(0) + F'(0)p + \tfrac{\theta}{2}p^2$이므로 초선형이다. $\mathsf{L} = F^\star$은 미분가능하고 $\mathsf{L}'(q)$는 $F(p) - pq$의 하나뿐인 최소점, 곧 $F'(p) = q$인 $p$이다([[strong-convexity-and-the-conjugate|강볼록성과 켤레함수]]의 (1)의 (i), (ii)). 그러므로
$$
\begin{gathered}
\mathsf{L}' = \Theta, \\
\mathsf{L}(q) = q\,\Theta(q) - F(\Theta(q))
\end{gathered}
$$
이다. $\Theta$가 순증가하므로 $\mathsf{L}$은 순볼록이다([[convexity-by-derivatives|도함수로 하는 볼록성의 판정]]의 (3)). $h$는 $\max\{|\alpha|, |\beta|\}$-립시츠이다([[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리의 둘째 꼴]]의 (2)). 호프–랙스 공식의 (2)에 의해 실수 $C \ge 0$이 있어 $(x, t)$의 최소점은 모두 $|x - y| \le Ct$를 만족하고, 최소점의 집합은 연속함수 $\Psi(x, t, \cdot)$가 값 $w(x, t)$를 갖는 점 전체이므로 닫힌집합이다. 따라서 콤팩트하고 가장 작은 원소와 가장 큰 원소가 있다.

**1의 증명.** $y_1$이 $(x_1, t)$의, $y_2$가 $(x_2, t)$의 최소점이고 $y_1 > y_2$라 하자. $a = x_1 - y_1$, $d = x_2 - y_2$, $b = x_1 - y_2$, $c = x_2 - y_1$이라 하면 $a + d = b + c$이고 $b$, $c$는 모두 $a$보다 크고 $d$보다 작다. $b = (1 - \lambda)a + \lambda d$이면 $c = \lambda a + (1 - \lambda)d$이므로 순볼록성에 의해
$$
\begin{aligned}
&\mathsf{L}(b/t) + \mathsf{L}(c/t) \\
&\quad < \mathsf{L}(a/t) + \mathsf{L}(d/t)
\end{aligned}
$$
이다. $t$를 곱하고 $h(y_1) + h(y_2)$를 더하면
$$
\begin{aligned}
&\Psi(x_1, t, y_2) + \Psi(x_2, t, y_1) \\
&\quad < \Psi(x_1, t, y_1) + \Psi(x_2, t, y_2)
\end{aligned}
$$
이다. 오른쪽은 $w(x_1, t) + w(x_2, t)$이므로 모순이다. 따라서 $y_1 \le y_2$이다.

**2의 증명.** $y$가 최소점이면 모든 $z$에서 $\Psi(x, t, z) \ge \Psi(x, t, y)$이다. $\mathsf{L}' = \Theta$는 $\tfrac{1}{\theta}$-립시츠이므로 실수 $e$에 대하여
$$
\begin{aligned}
&t\,\mathsf{L}\Bigl(\frac{x - y - e}{t}\Bigr) - t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) \\
&\quad \le -pe + \frac{e^2}{2\theta t}
\end{aligned}
$$
이다. $z = y + e$를 넣으면
$$
h(y + e) - h(y) \ge pe - \frac{e^2}{2\theta t}
$$
이다. $0 < e \le \delta$이면 왼쪽은 $e\sup_{[y, y + \delta]} f$ 이하이다. $e$로 나누고 $e \to 0$으로 보내면 $\sup_{[y, y + \delta]} f \ge p$이다. $-\delta \le e < 0$이면 왼쪽은 $-|e|\inf_{[y - \delta, y]} f$ 이하이므로 $\inf_{[y - \delta, y]} f \le p + \tfrac{|e|}{2\theta t}$이고, $e \to 0$으로 보내면 (i)이다. $f$의 값이 $[\alpha, \beta]$에 들므로 $\alpha \le p \le \beta$이고, $F'(p) = (x - y)/t$이므로 (ii)이다. $f$가 $y$에서 연속이면 $\delta \to 0$일 때 (i)의 하한과 상한이 모두 $f(y)$로 가므로 $p = f(y)$이다.

**3의 증명.** (1)에 의해 $y^+(x_1, t) \le y^-(x_2, t) \le y^+(x_2, t)$이므로
$$
\begin{aligned}
&\frac{x_2 - y^+(x_2, t)}{t} \\
&\quad \le \frac{x_1 - y^+(x_1, t)}{t} + \frac{x_2 - x_1}{t}
\end{aligned}
$$
이다. $\Theta$는 증가하고 $\tfrac{1}{\theta}$-립시츠이므로 결론을 얻는다.

**4의 증명.** $t = 0$이면 $w(\cdot, 0) = h$이므로 정의이다. $t > 0$이라 하자. (3)에 의해 $\tfrac{x}{\theta t} - u(x, t)$는 $x$에 대하여 단조증가이므로 $u(\cdot, t)$는 상자마다 적분가능하다([[monotone-implies-integrable|단조함수는 적분가능하다]]의 (4)). $x$, $x'$이 실수이고 $y = y^+(x, t)$라 하면, $w(x', t) \le \Psi(x', t, y)$이므로 (2)에서와 같이
$$
\begin{aligned}
&w(x', t) - w(x, t) \\
&\quad \le (x' - x)u(x, t) + \frac{(x' - x)^2}{2\theta t}
\end{aligned}
$$
이다. $x < x'$일 때 이 식과, $x$와 $x'$을 바꾼 식을 합치면
$$
\begin{aligned}
&(x' - x)u(x', t) - \frac{(x' - x)^2}{2\theta t} \\
&\ \le w(x', t) - w(x, t) \\
&\ \le (x' - x)u(x, t) + \frac{(x' - x)^2}{2\theta t}
\end{aligned}
$$
이다. 이것을 (가)라 하자. $[a, b]$의 분할의 작은 구간마다 (가)를 써서 더하면, $w(b, t) - w(a, t)$는 오른쪽 끝과 왼쪽 끝의 [[riemann-integral-as-limit-of-riemann-sums|리만 합]] 사이에 (분할의 메시)$\cdot\tfrac{b - a}{2\theta t}$의 오차로 놓인다. 메시를 $0$으로 보내면 두 리만 합이 $\int_a^b u(x, t)\,dx$로 간다.

**5의 증명.** $t_0 > 0$이고 $\varepsilon > 0$이라 하자. 먼저 $\delta > 0$이 있어, $|x - x_0| < \delta$, $|t - t_0| < \delta$이면 $(x, t)$의 최소점이 모두 열린구간
$$
\begin{aligned}
V &= \bigl(y^-(x_0, t_0) - \varepsilon, \\
&\qquad y^+(x_0, t_0) + \varepsilon\bigr)
\end{aligned}
$$
에 드는 것을 보인다. $\delta \le \min\{1, t_0/2\}$이면 이 최소점들은 모두 $|y - x_0| \le 1 + C(t_0 + 1)$을 만족한다. 이 닫힌구간에서 $V$를 뺀 집합 $K$는 [[heine-borel-in-rn|콤팩트]]하다. $K = \emptyset$이면 보일 것이 없다. 아니면 $\Psi(x_0, t_0, \cdot)$는 $K$에서 최솟값을 갖고([[extreme-value-theorem-for-compact-spaces|최대·최소 정리]]) 그 값은 $w(x_0, t_0) + 3e$($e > 0$)의 꼴이다. $\Psi$는 콤팩트 집합에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이고 $w$는 연속이므로(호프–랙스 공식의 (4)), $\delta$를 줄이면 $y \in K$에서
$$
\begin{aligned}
\Psi(x, t, y) &\ge w(x_0, t_0) + 2e \\
&> w(x, t)
\end{aligned}
$$
이다. 따라서 $K$에는 $(x, t)$의 최소점이 없다.

$y^-(x_0, t_0) = y^+(x_0, t_0)$이면 이것은 $y^+$가 $(x_0, t_0)$에서 연속이라는 뜻이고, 따라서 $u$도 그렇다. 시각 $t$를 정하면 (1)에 의해 $x$마다의 열린구간 $(y^-(x, t), y^+(x, t))$는 서로 겹치지 않고, $|x| \le R$이면 모두 $[-R - Ct, R + Ct]$에 포함된다. 그러므로 길이가 $c$ 이상인 것은 $\tfrac{2(R + Ct)}{c}$개 이하이다. $y^-(x, t) < y^+(x, t)$인 $x$마다 이 열린구간의 유리수 가운데 [[rationals-are-countable|유리수의 열거]] 하나에서 가장 먼저 나오는 것을 대응시키면([[rationals-are-dense|유리수의 조밀성]]) 단사이므로 마지막 문장을 얻는다.

**6의 증명.** (부류) $u$의 값은 $[\alpha, \beta]$에 든다. $t_0 > 0$이고 $x_0 \in \mathbb{R}$이라 하자. (5)의 증명에서 보인 것에 의해 $(x_0, t_0)$ 가까이의 두 점의 $(x - y^+)/t$의 차는 $(y^+(x_0, t_0) - y^-(x_0, t_0))/t_0$보다 조금 큰 수로 눌리므로, $u$의 $(x_0, t_0)$에서의 진동은 $\tfrac{1}{\theta t_0}(y^+(x_0, t_0) - y^-(x_0, t_0))$ 이하이다. (5)에 의해 $[-R, R]$에서 진동이 $\varepsilon$ 이상인 $x_0$은 유한 개이다.

$t \to 0$일 때를 본다. $R > 0$, $\varepsilon > 0$이라 하고, $f$의 상합과 하합의 차가 $\varepsilon$ 이하인 $[-R - 1, R + 1]$의 분할을 잡아 그 점의 개수를 $N$이라 하자([[darboux-sums|다르부 합]]). $\rho = (\Lambda + 1)t < 1$이라 하자. (2)의 (i), (ii)에 $\delta = t$를 쓰면 $u(x, t)$와 $f(x)$는 모두 $[x - \rho, x + \rho]$에서의 $f$의 하한과 상한 사이에 있다. 이 구간이 작은 구간 하나에 포함되면 $|u(x, t) - f(x)|$는 그 작은 구간에서의 상한과 하한의 차 이하이고, 그렇지 않은 $x$는 길이의 합이 $2N\rho$ 이하인 유한 개의 구간에 든다. 그러므로
$$
\begin{aligned}
&\int_{-R}^{R} |u(x, t) - f(x)|\,dx \\
&\quad \le \varepsilon + 2N\rho(\beta - \alpha)
\end{aligned}
$$
이고, $t \to 0$일 때 왼쪽은 $0$으로 간다. 시각에 이어지는 유계함수의 (5)의 (ii)에 의해 $u \in \mathfrak{B}_\infty$이다.

(시각의 차분) $\sigma > 0$이고 $t \ge 2\sigma$, $0 < s \le \sigma$라 하자. 실수 $c$에 대하여 $k_c(\tau) = \tau\,\mathsf{L}(c/\tau)$로 두면 준비에서 구한 식에 의해
$$
\begin{aligned}
k_c'(\tau) &= \mathsf{L}(c/\tau) - \frac{c}{\tau}\Theta(c/\tau) \\
&= -F(\Theta(c/\tau))
\end{aligned}
$$
이다. $y = y^+(x, t)$, $c = x - y$이면 $w(x, t - s) \le \Psi(x, t - s, y)$이고, $y' = y^+(x, t - s)$, $c' = x - y'$이면 $w(x, t) \le \Psi(x, t, y')$이므로
$$
\begin{aligned}
&\int_{t - s}^{t} F(\Theta(c'/\tau))\,d\tau \\
&\ \le w(x, t - s) - w(x, t) \\
&\ \le \int_{t - s}^{t} F(\Theta(c/\tau))\,d\tau
\end{aligned}
$$
이다. 이 적분에서 $|c/\tau| \le 2C$, $|c'/\tau| \le C$이고, $c/\tau$와 $c/t$의 차, $c'/\tau$와 $c'/(t - s)$의 차는 절댓값이 $Cs/\sigma$ 이하이다. $F \circ \Theta$는 $[-2C, 2C]$에서 연속미분가능하므로 립시츠이다. $F(\Theta(c/t)) = F(u(x, t))$이고 $F(\Theta(c'/(t - s))) = F(u(x, t - s))$이므로, $x$, $t$, $s$에 상관없는 실수 $B_\sigma$가 있어
$$
\begin{aligned}
&F(u(x, t - s)) - B_\sigma s \\
&\ \le \frac{w(x, t - s) - w(x, t)}{s} \\
&\ \le F(u(x, t)) + B_\sigma s
\end{aligned}
$$
이다. 이것을 (나)라 하자.

(약한 해) $\varphi \in C_c^1(G_\infty)$라 하고 $\varphi$를 $G_\infty$ 밖에서 $0$으로 늘인다. $\sigma > 0$, $R > 0$, $T' > 0$을 $|x| \ge R$이거나 $t \le 2\sigma$이거나 $t \ge T'$이면 $\varphi(x, t) = 0$이게 잡고 $0 < s \le \sigma$라 하자. 먼저 모든 $t > 0$과, $C_c^1(\mathbb{R})$의 모든 $\psi$에서
$$
\begin{aligned}
&\int_{\mathbb{R}} u(x, t)\psi(x)\,dx \\
&\quad = -\int_{\mathbb{R}} w(x, t)\psi'(x)\,dx
\end{aligned}
$$
이다. 이것은, $\psi'(x)$를 $\tfrac{1}{e}(\psi(x) - \psi(x - e))$로 바꾼 오른쪽이 $\int \psi(x)\tfrac{1}{e}(w(x + e, t) - w(x, t))\,dx$이고, (가)에 의해 이 차분과 $u(x, t)$의 차가 $|u(x + e, t) - u(x, t)| + \tfrac{e}{2\theta t}$ 이하이므로, $e \to 0$으로 보내고 [[mollification-of-integrable-functions|평행이동의 연속]](그 항목의 (1))을 쓴 것이다. 이제
$$
\begin{aligned}
&\int_{G_\infty} u(x, t)\,\frac{\varphi(x, t + s) - \varphi(x, t)}{s} \\
&= -\int_{G_\infty} w(x, t) \\
&\qquad \cdot \frac{\partial_1\varphi(x, t + s) - \partial_1\varphi(x, t)}{s} \\
&= -\int_{G_\infty} \partial_1\varphi(x, t) \\
&\qquad \cdot \frac{w(x, t - s) - w(x, t)}{s}
\end{aligned}
$$
이다. 첫 등식은 시각마다 앞의 식을 쓰고 시각으로 적분한 것이고(시각에 이어지는 유계함수의 (2)의 (iii)), 둘째 등식은 첫 항에서 시각을 $s$만큼 옮긴 것이다. $s \to 0$일 때 첫 줄은 $\int_{G_\infty} u\,\partial_2\varphi$로 간다. $v = F(u)$는 $\mathfrak{B}_\infty$의 원소이고(시각에 이어지는 유계함수의 (1)), (나)에 의해 마지막 줄의 차분과 $v(x, t)$의 차는 $|v(x, t - s) - v(x, t)| + B_\sigma s$ 이하이다. 이것을 $[-R, R] \times [2\sigma, T']$에서 적분한 것은 평행이동의 연속에 의해 $0$으로 간다. 따라서
$$
\int_{G_\infty} \bigl(u\,\partial_2\varphi + F(u)\,\partial_1\varphi\bigr) = 0
$$
이다. 곧 $u$는 초깃값이 $f$인 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]이다.

(엔트로피) $F$는 볼록하고 (3)이 성립하므로 [[one-sided-lipschitz-condition|볼록 유량과 한쪽 립시츠 조건]]의 (4)에 $c = \tfrac{1}{\theta}$을 쓰면 $u$는 엔트로피 해이다. 마지막 문장은 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)이다.

**7의 증명.** $s > \beta$에서
$$
\begin{aligned}
F(s) &= F_1(\beta) + F_1'(\beta)(s - \beta) \\
&\quad + \tfrac12F_1''(\beta)(s - \beta)^2
\end{aligned}
$$
로, $s < \alpha$에서 $\beta$를 $\alpha$로 바꾼 식으로, $[\alpha, \beta]$에서 $F = F_1$로 정하면 $F$는 두 번 연속미분가능하고 모든 점에서 $F'' \ge \theta$이다. 랙스–올레이닉 함수의 값은 $[\alpha, \beta]$에 드므로 엔트로피 해의 (7)에 의해 $F_1$의 엔트로피 해이기도 하다.

**8의 증명.** $F''(s) = -F_1''(-s) \ge \theta$이고 $-f$의 값은 $[-\beta, -\alpha]$에 든다. (6)에 의해 $v$는 $F$의 엔트로피 해이고, 엔트로피 해의 (6)의 (ii)에 의해 $-v$는 $s$에서의 값이 $-F(-s) = F_1(s)$인 유량함수의 엔트로피 해이다.
:::

## 예시와 반례

:::example[계단 하나에서 두 파를 다시 얻기]
$F(s) = \tfrac12s^2$이면 $\Theta(q) = q$, $\mathsf{L}(q) = \tfrac12q^2$이고 공식은 $u = (x - y^+)/t$입니다. $x < 0$에서 $f = a$, $x \ge 0$에서 $f = b$라 합시다. $y < 0$에서 $h(y) = ay$, $y \ge 0$에서 $h(y) = by$입니다. $t > 0$일 때 $\tfrac{(x - y)^2}{2t} + h(y)$의 최소점이 될 수 있는 것은 셋입니다. $y = x - at$(음수일 때, 값 $ax - \tfrac12a^2t$), $y = x - bt$(양수일 때, 값 $bx - \tfrac12b^2t$), $y = 0$(값 $\tfrac{x^2}{2t}$)입니다.

$a > b$이면 처음 둘의 값이 같아지는 곳은 $x = \tfrac{a + b}{2}t$이고, $y = 0$은 어느 $x$에서도 이 둘 가운데 쓸 수 있는 것보다 작지 않습니다. 왼쪽에서는 $u = a$, 오른쪽에서는 $u = b$로 충격파입니다. $a < b$이고 $at < x < bt$이면 처음 둘은 쓸 수 없고 $y = 0$만 남아 $u = x/t$, 곧 희박파입니다. 두 경우를 나누어 풀 필요 없이 최소점만 찾으면 됩니다.
:::

:::example[초깃값을 매끄럽게 한다]
$F(s) = \tfrac12s^2$이라 합시다. $f$가 $x < 0$에서 $0$, $x \ge 0$에서 $1$이면 올라가는 도약이 있습니다. (3)에 의하면 $t > 0$에서는 $u(x_2, t) - u(x_1, t) \le (x_2 - x_1)/t$이므로 도약이 곧바로 사라집니다. 실제로 $u = x/t$가 $0$에서 $1$까지 이어 줍니다. 이 $u$에서 (3)은 등호이므로 상수 $\tfrac{1}{\theta t}$를 줄일 수 없습니다. 내려가는 도약은 그대로 남아 움직입니다.
:::

:::counterexample[오목한 유량함수에 그대로 쓴 식]
$F_1(s) = -\tfrac12s^2$에서 $\mathsf{L}$의 식을 그대로 쓰면 $pq - F_1(p) = pq + \tfrac12p^2$의 최댓값이 없습니다. (8)처럼 $F(s) = -F_1(-s) = \tfrac12s^2$으로 옮기고 초깃값도 $-f$로 바꾸어야 합니다. $f$가 $0$에서 $1$로 올라가는 계단이면 $-f$는 내려가는 계단이므로 $v$는 빠르기 $-\tfrac12$의 충격파이고, $-v$는 $0$에서 $1$로 올라가며 뛰는 충격파입니다. 오목한 유량함수에서는 올라가는 도약이 남습니다.
:::

## 확인 질문

:::check[y^+ 대신 y^-를 쓰면 다른 해가 나오는가?]
점마다의 값은 달라질 수 있지만 거의 같은 함수입니다. (5)에 의해 시각마다 두 값이 다른 $x$는 가산이고, 그 가운데 차가 $c$ 이상인 것은 유계인 구간마다 유한 개입니다. 적분의 값이 달라지지 않으므로 같은 엔트로피 해를 나타냅니다.
:::

:::check[f가 연속이고 y^-(x, t) < y^+(x, t)이면 점 (x, t)에는 어떤 특성직선이 모이는가?]
(2)의 (iii)에 의해 $y^-$와 $y^+$에서 나온 두 특성직선이 모두 $(x, t)$를 지납니다. $(x - y^-)/t > (x - y^+)/t$이므로 왼쪽에서 온 직선이 더 빠르고, $f(y^-) > f(y^+)$입니다. 곧 해는 왼쪽의 큰 값에서 오른쪽의 작은 값으로 뜁니다.
:::

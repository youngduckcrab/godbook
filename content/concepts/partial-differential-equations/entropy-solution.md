---
title: 엔트로피 짝과 엔트로피 해
title_en: Entropy Pairs and Entropy Solutions
aliases: [엔트로피 해, 엔트로피 짝, 크루시코프 유량, entropy solution, Kruzkov entropy condition, entropy pair]
kind: definition
field: partial-differential-equations
msc: ["35L65", "35L67", "35D30"]
level: grad
summary: 모든 상수와의 차이가 적분의 뜻으로 저절로 늘어나지 않는다는 부등식으로 보존법칙의 엔트로피 해를 정한다. 이 부등식에서 약한 해의 등식과 모든 볼록함수의 부등식이 나온다는 것, 두 시각 사이의 꼴, 대칭과 이어 붙이기와 극한에서 엔트로피 해가 남는다는 것을 증명한다.
requires: [conservation-law, integrable-functions-continuous-in-time, weak-solution-of-a-conservation-law, rankine-hugoniot-condition, mollification-in-l2, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, smooth-bump-functions, lipschitz-continuity, mean-value-theorem, convex-function, convexity-by-derivatives, fundamental-theorem-of-calculus-first-form]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Definition 19.3 (인쇄 p.125), Remark 19.3, Proposition 19.2 (인쇄 p.126)"
    checked: original
    note: "출처는 연속미분가능한 볼록함수 전체로 정의하고, 상수와의 차이로 적은 부등식이 그것과 같은 말임을 Proposition 19.2 로 진술한다. 이 항목은 뒤의 것을 정의로 삼고 두 번 연속미분가능한 볼록함수의 것을 (3)에 둔다. 출처의 f(u⊤κ) − f(u⊥κ) 는 이 항목의 q_F(u, κ) 이다. 출처는 시험함수를 시각 0 까지 쓰고 유량함수를 연속미분가능으로 둔다. 국소 립시츠인 유량함수에 맞춘 q_η 의 식과 (1)–(10)의 증명은 이 사이트에서 썼다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "2.3 절, Definition 2.5 (p.8), Remark 2.1 (p.9)"
    checked: original
    note: "출처는 연립에서 볼록인 엔트로피 하나로 부등식을 적는다. 물리의 엔트로피는 오목하고 수학의 엔트로피는 볼록해서 늘고 주는 방향이 반대라는 설명은 Remark 2.1 에 있다."
  - ref: hashash-l1-contraction
    loc: "Definition 4.3 (p.8), Lemma 4.5 (p.9)"
    checked: original
    note: "Lemma 4.5 는 두 번 연속미분가능한 볼록함수의 부등식에서 상수와의 차이의 부등식을 얻는다. (3)의 (ii)의 한 방향이 이것이다."
  - ref: dionne-partial-differential-equations
    loc: "Entropy Pairs 소절, shock_waves.tex:2835–2923"
    checked: original
    note: "출처는 연립방정식에서 D F = D E · D G 인 두 함수의 짝 (E, F) 를 entropy pair 라 하고, 그런 짝 하나에 대한 부등식을 만족하는 strong solution 을 entropy solution 이라 한다. 출처의 정의는 E 가 볼록하다는 조건을 적지 않는다. 고전적 해에서 부등식이 등식이 된다는 것은 (4)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$는 양의 실수이거나 $\infty$이고, $E_T$, $G_T$, 시각에 이어지는 유계함수의 집합 $\mathfrak{B}_T$, 단면 $u(\cdot, t)$, 거의 같다는 말, $a^+ = \max(a, 0)$은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. 시험함수의 집합 $C_c^1(G_T)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. $f : \mathbb{R} \to \mathbb{R}$는 유계이고 상자마다 적분가능하다.

**유량함수의 조건.** 함수 $F : \mathbb{R} \to \mathbb{R}$가 **국소 립시츠**인 것은 정확히 모든 실수 $\alpha \le \beta$에서 $F$를 $[\alpha, \beta]$로 제한한 것이 [[lipschitz-continuity|립시츠 연속]]일 때이다. 그 제한의 립시츠 상수를 $[\alpha, \beta]$에서의 $F$의 립시츠 상수라 한다. 연속미분가능한 함수는 국소 립시츠이고, 국소 립시츠인 함수는 연속이다. 아래에서 $F$는 국소 립시츠이고 [[conservation-law|보존법칙]] $\partial_2 u + \partial_1(F(u)) = 0$의 유량함수이다.

**크루시코프 유량.** 실수 $a$, $b$에 대하여
$$
\begin{aligned}
q_F(a, b) &= F(\max(a, b)) \\
&\quad - F(\min(a, b)), \\
q_F^+(a, b) &= F(\max(a, b)) - F(b)
\end{aligned}
$$
로 둔다. $a > b$이면 둘 다 $F(a) - F(b)$이고, $a \le b$이면 첫째는 $F(b) - F(a)$, 둘째는 $0$이다. $q_F(a, b) = q_F(b, a)$이고 $q_F(a, b) = q_F^+(a, b) + q_F^+(b, a)$이며, 둘 다 $F$에 대하여 선형이다. $a, b, b' \in [\alpha, \beta]$이고 $\Lambda$가 $[\alpha, \beta]$에서의 $F$의 립시츠 상수이면
$$
\begin{gathered}
|q_F(a, b)| \le \Lambda|a - b|, \\
|q_F^+(a, b)| \le \Lambda(a - b)^+
\end{gathered}
$$
이고, $|q_F(a, b) - q_F(a, b')|$, $|q_F(b, a) - q_F(b', a)|$와 $q_F$를 $q_F^+$로 바꾼 두 값은 모두 $\Lambda|b - b'|$ 이하이다.

**엔트로피 해.** 함수 $u : E_T \to \mathbb{R}$가 다음을 만족하면 $u$를 초깃값이 $f$인 $E_T$ 위의 ($F$의) **엔트로피 해**(entropy solution)라 한다.

- (가) $u \in \mathfrak{B}_T$이고 모든 실수 $x$에서 $u(x, 0) = f(x)$이다.
- (나) 모든 실수 $k$와, $0 \le \varphi$인 모든 $\varphi \in C_c^1(G_T)$에서
  $$
  \begin{aligned}
  &\int_{G_T} \bigl(|u - k|\,\partial_2\varphi \\
  &\qquad + q_F(u, k)\,\partial_1\varphi\bigr) \ge 0
  \end{aligned}
  $$
  이다.

초깃값을 말하지 않고 엔트로피 해라 하면 초깃값이 $u(\cdot, 0)$인 것을 뜻한다. 여기서 엔트로피는 보존법칙에서 쓰는 이름이고, 확률분포의 정보량을 재는 엔트로피와 다른 말이다.

**엔트로피 짝.** 두 번 연속미분가능한 [[convex-function|볼록함수]] $\eta : \mathbb{R} \to \mathbb{R}$에 대하여
$$
q_\eta(s) = \eta'(s)F(s) - \int_0^s \eta''(r)F(r)\,dr
$$
로 두고 $(\eta, q_\eta)$를 $F$의 **엔트로피 짝**(entropy pair)이라 한다. $F$가 연속미분가능하면 $q_\eta$도 그렇고 $q_\eta' = \eta' F'$이다.

다음이 성립한다. $u$는 $E_T$에서 정의된 실숫값 함수이다.

1. (약한 해) 엔트로피 해는 초깃값이 같은 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]이다.
2. (**시각 구간 꼴**) $v, w \in \mathfrak{B}_T$라 하자. $0 \le \varphi$인 모든 $\varphi \in C_c^1(G_T)$에서 $\int_{G_T} (v\,\partial_2\varphi + w\,\partial_1\varphi) \ge 0$인 것은 정확히, $0 \le t_0 < t_1 < T$인 모든 $t_0$, $t_1$과 $0 \le \varphi$인 모든 $\varphi \in C_c^1(\mathbb{R}^2)$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} v(x, t_1)\varphi(x, t_1)\,dx \\
   &\ \le \int_{\mathbb{R}} v(x, t_0)\varphi(x, t_0)\,dx \\
   &\quad + \int_{t_0}^{t_1}\!\int_{\mathbb{R}} (v\,\partial_2\varphi \\
   &\qquad\qquad + w\,\partial_1\varphi)\,dx\,dt
   \end{aligned}
   $$
   일 때이다. 특히 (가)를 만족하는 $u$가 엔트로피 해인 것은 정확히 모든 실수 $k$에서 $v = |u - k|$, $w = q_F(u, k)$가 이 부등식을 만족할 때이다. 이때 $0 \le \varphi \in C_c^1(\mathbb{R}^2)$가 어떤 $t_1 < T$에 대하여 $t \ge t_1$인 모든 점에서 $0$이면
   $$
   \begin{aligned}
   &\int_{G_T} \bigl(|u - k|\,\partial_2\varphi \\
   &\qquad + q_F(u, k)\,\partial_1\varphi\bigr) \\
   &\ + \int_{\mathbb{R}} |f(x) - k|\,\varphi(x, 0)\,dx \ge 0
   \end{aligned}
   $$
   이다.
3. (볼록함수마다의 부등식) $\eta : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능한 볼록함수라 하자.
   - (i) $\alpha < \beta$이고 $c = \frac{1}{2}(\eta'(\alpha) + \eta'(\beta))$이면, 실수 $c_0$, $c_1$이 있어 모든 $s \in [\alpha, \beta]$에서
     $$
     \begin{aligned}
     &\eta(s) = cs + c_0 \\
     &\quad + \tfrac{1}{2}\int_\alpha^\beta |s - k|\,\eta''(k)\,dk, \\
     &q_\eta(s) = cF(s) + c_1 \\
     &\quad + \tfrac{1}{2}\int_\alpha^\beta q_F(s, k)\,\eta''(k)\,dk
     \end{aligned}
     $$
     이다.
   - (ii) (가)를 만족하는 $u$가 엔트로피 해인 것은 정확히, 두 번 연속미분가능한 모든 볼록함수 $\eta$와 $0 \le \varphi$인 모든 $\varphi \in C_c^1(G_T)$에서
     $$
     \begin{aligned}
     &\int_{G_T} \bigl(\eta(u)\,\partial_2\varphi \\
     &\qquad + q_\eta(u)\,\partial_1\varphi\bigr) \ge 0
     \end{aligned}
     $$
     일 때이다.
4. (미분가능한 해) $u$와 $F(u)$가 $E_T$에서 유계이고 연속이며 $G_T$에서 연속미분가능하고 $G_T$에서 $\partial_2 u + \partial_1(F(u)) = 0$이면, $u$는 엔트로피 해이고 (나)와 (3)의 (ii)의 부등식은 부호에 관계없이 모든 $\varphi \in C_c^1(G_T)$에서 등식이다.
5. (한쪽 부등식) (가)를 만족하는 $u$가 엔트로피 해인 것은 정확히, 모든 실수 $k$와 $0 \le \varphi$인 모든 $\varphi \in C_c^1(G_T)$에서 다음 두 부등식이 모두 성립할 때이다.
   $$
   \begin{aligned}
   &\int_{G_T} \bigl((u - k)^+\,\partial_2\varphi \\
   &\qquad + q_F^+(u, k)\,\partial_1\varphi\bigr) \ge 0, \\
   &\int_{G_T} \bigl((k - u)^+\,\partial_2\varphi \\
   &\qquad + q_F^+(k, u)\,\partial_1\varphi\bigr) \ge 0
   \end{aligned}
   $$
6. (대칭) $u$가 $E_T$ 위의 $F$의 엔트로피 해라 하자.
   - (i) $\lambda \ne 0$, $\mu > 0$, $x_0 \in \mathbb{R}$, $s_0 \in [0, T)$이면 $(x, t)$에서의 값이 $u(\lambda x + x_0, \mu t + s_0)$인 함수는 $E_{(T - s_0)/\mu}$ 위의 $\frac{\mu}{\lambda}F$의 엔트로피 해이다($T = \infty$이면 $(T - s_0)/\mu = \infty$). 특히 $u(x + x_0, t + s_0)$과 $\lambda > 0$일 때의 $u(\lambda x, \lambda t)$는 $F$의, $u(-x, t)$는 $-F$의 엔트로피 해이다.
   - (ii) $-u$는 $s$에서의 값이 $-F(-s)$인 유량함수의 엔트로피 해이다.
7. (값의 범위) $\alpha \le \beta$이고 $u$의 값이 모두 $[\alpha, \beta]$에 든다고 하자. (가)를 만족하는 $u$가 모든 $k \in [\alpha, \beta]$에서 (나)의 부등식을 만족하면 엔트로피 해이다. $G : \mathbb{R} \to \mathbb{R}$가 국소 립시츠이고 어떤 실수 $c$가 있어 $[\alpha, \beta]$의 모든 $s$에서 $G(s) = F(s) + c$이면, $u$가 $F$의 엔트로피 해인 것은 정확히 $G$의 엔트로피 해일 때이다.
8. (시각을 이어 붙이기) $u$가 초깃값이 $f$인 $E_T$ 위의 엔트로피 해이고 $0 < s_0 < T$이며 $w$가 $E_{T''}$ 위의 엔트로피 해이고 $w(\cdot, 0)$이 $u(\cdot, s_0)$과 거의 같다고 하자. $t < s_0$일 때 $u(x, t)$, $s_0 \le t < s_0 + T''$일 때 $w(x, t - s_0)$으로 정한 함수는 초깃값이 $f$인 $E_{s_0 + T''}$ 위의 엔트로피 해이다.
9. (거의 같은 함수) $u$가 엔트로피 해이고 $v \in \mathfrak{B}_T$가 $u$와 거의 같으면 $v$도 엔트로피 해이다.
10. (극한) $M > 0$이고, 모든 자연수 $m$에서 $F_m : \mathbb{R} \to \mathbb{R}$가 국소 립시츠이고 $u_m$이 $E_T$ 위의 $F_m$의 엔트로피 해이며 $|u_m| \le M$이라 하자. $m \to \infty$일 때 $\sup_{|s| \le M} |F_m(s) - F(s)| \to 0$이고, $u \in \mathfrak{B}_T$가 $|u| \le M$을 만족하며 $G_T$에 포함되는 모든 비퇴화 닫힌 상자 $B$에서 $\int_B |u_m - u| \to 0$이면, $u$는 $F$의 엔트로피 해이다.
:::

:::english
$T$ is a positive real number or $\infty$; $E_T$, $G_T$, the set $\mathfrak{B}_T$ of bounded functions continuous in time, the section $u(\cdot, t)$, the phrase "almost equal" and $a^+ = \max(a, 0)$ are those of the item on bounded functions continuous in time. The set $C_c^1(G_T)$ of test functions is that of the item on square-integrable functions on an open set. $f : \mathbb{R} \to \mathbb{R}$ is bounded and integrable on every box.

**Condition on the flux.** A function $F : \mathbb{R} \to \mathbb{R}$ is **locally Lipschitz** if and only if its restriction to $[\alpha, \beta]$ is Lipschitz continuous for all real $\alpha \le \beta$. A Lipschitz constant of that restriction is called a Lipschitz constant of $F$ on $[\alpha, \beta]$. A continuously differentiable function is locally Lipschitz, and a locally Lipschitz function is continuous. Below, $F$ is locally Lipschitz and is the flux function of the conservation law $\partial_2 u + \partial_1(F(u)) = 0$.

**Kruzkov flux.** For real $a$, $b$ put
$$
\begin{aligned}
q_F(a, b) &= F(\max(a, b)) \\
&\quad - F(\min(a, b)), \\
q_F^+(a, b) &= F(\max(a, b)) - F(b).
\end{aligned}
$$
If $a > b$, both equal $F(a) - F(b)$; if $a \le b$, the first is $F(b) - F(a)$ and the second is $0$. We have $q_F(a, b) = q_F(b, a)$ and $q_F(a, b) = q_F^+(a, b) + q_F^+(b, a)$, and both are linear in $F$. If $a, b, b' \in [\alpha, \beta]$ and $\Lambda$ is a Lipschitz constant of $F$ on $[\alpha, \beta]$, then
$$
\begin{gathered}
|q_F(a, b)| \le \Lambda|a - b|, \\
|q_F^+(a, b)| \le \Lambda(a - b)^+,
\end{gathered}
$$
and $|q_F(a, b) - q_F(a, b')|$, $|q_F(b, a) - q_F(b', a)|$ and the two values obtained by replacing $q_F$ by $q_F^+$ are all at most $\Lambda|b - b'|$.

**Entropy solution.** A function $u : E_T \to \mathbb{R}$ is called an **entropy solution** (for $F$) on $E_T$ with initial value $f$ if it satisfies the following.

- (a) $u \in \mathfrak{B}_T$, and $u(x, 0) = f(x)$ for every real $x$.
- (b) For every real $k$ and every $\varphi \in C_c^1(G_T)$ with $0 \le \varphi$,
  $$
  \begin{aligned}
  &\int_{G_T} \bigl(|u - k|\,\partial_2\varphi \\
  &\qquad + q_F(u, k)\,\partial_1\varphi\bigr) \ge 0.
  \end{aligned}
  $$

If no initial value is mentioned, an entropy solution means one with initial value $u(\cdot, 0)$. Here entropy is a name used for conservation laws; it is a different notion from the entropy measuring the information of a probability distribution.

**Entropy pair.** For a twice continuously differentiable convex function $\eta : \mathbb{R} \to \mathbb{R}$ put
$$
q_\eta(s) = \eta'(s)F(s) - \int_0^s \eta''(r)F(r)\,dr
$$
and call $(\eta, q_\eta)$ an **entropy pair** of $F$. If $F$ is continuously differentiable, so is $q_\eta$, and $q_\eta' = \eta' F'$.

The following hold. $u$ is a real-valued function defined on $E_T$.

1. (Weak solution) An entropy solution is a weak solution of the conservation law with the same initial value.
2. (**Time-interval form**) Let $v, w \in \mathfrak{B}_T$. Then $\int_{G_T} (v\,\partial_2\varphi + w\,\partial_1\varphi) \ge 0$ for every $\varphi \in C_c^1(G_T)$ with $0 \le \varphi$ if and only if, for all $t_0$, $t_1$ with $0 \le t_0 < t_1 < T$ and every $\varphi \in C_c^1(\mathbb{R}^2)$ with $0 \le \varphi$,
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} v(x, t_1)\varphi(x, t_1)\,dx \\
   &\ \le \int_{\mathbb{R}} v(x, t_0)\varphi(x, t_0)\,dx \\
   &\quad + \int_{t_0}^{t_1}\!\int_{\mathbb{R}} (v\,\partial_2\varphi \\
   &\qquad\qquad + w\,\partial_1\varphi)\,dx\,dt.
   \end{aligned}
   $$
   In particular, a function $u$ satisfying (a) is an entropy solution if and only if $v = |u - k|$, $w = q_F(u, k)$ satisfy this inequality for every real $k$. In that case, if $0 \le \varphi \in C_c^1(\mathbb{R}^2)$ vanishes at all points with $t \ge t_1$ for some $t_1 < T$, then
   $$
   \begin{aligned}
   &\int_{G_T} \bigl(|u - k|\,\partial_2\varphi \\
   &\qquad + q_F(u, k)\,\partial_1\varphi\bigr) \\
   &\ + \int_{\mathbb{R}} |f(x) - k|\,\varphi(x, 0)\,dx \ge 0.
   \end{aligned}
   $$
3. (Inequality for each convex function) Let $\eta : \mathbb{R} \to \mathbb{R}$ be a twice continuously differentiable convex function.
   - (i) If $\alpha < \beta$ and $c = \frac{1}{2}(\eta'(\alpha) + \eta'(\beta))$, there are real numbers $c_0$, $c_1$ such that, for all $s \in [\alpha, \beta]$,
     $$
     \begin{aligned}
     &\eta(s) = cs + c_0 \\
     &\quad + \tfrac{1}{2}\int_\alpha^\beta |s - k|\,\eta''(k)\,dk, \\
     &q_\eta(s) = cF(s) + c_1 \\
     &\quad + \tfrac{1}{2}\int_\alpha^\beta q_F(s, k)\,\eta''(k)\,dk.
     \end{aligned}
     $$
   - (ii) A function $u$ satisfying (a) is an entropy solution if and only if, for every twice continuously differentiable convex function $\eta$ and every $\varphi \in C_c^1(G_T)$ with $0 \le \varphi$,
     $$
     \begin{aligned}
     &\int_{G_T} \bigl(\eta(u)\,\partial_2\varphi \\
     &\qquad + q_\eta(u)\,\partial_1\varphi\bigr) \ge 0
     \end{aligned}.
     $$
4. (Differentiable solutions) If $u$ and $F(u)$ are bounded and continuous on $E_T$ and continuously differentiable on $G_T$, and $\partial_2 u + \partial_1(F(u)) = 0$ on $G_T$, then $u$ is an entropy solution, and the inequalities in (b) and in (3)(ii) are equalities for every $\varphi \in C_c^1(G_T)$, whatever its sign.
5. (One-sided inequalities) A function $u$ satisfying (a) is an entropy solution if and only if both of the following hold for every real $k$ and every $\varphi \in C_c^1(G_T)$ with $0 \le \varphi$.
   $$
   \begin{aligned}
   &\int_{G_T} \bigl((u - k)^+\,\partial_2\varphi \\
   &\qquad + q_F^+(u, k)\,\partial_1\varphi\bigr) \ge 0, \\
   &\int_{G_T} \bigl((k - u)^+\,\partial_2\varphi \\
   &\qquad + q_F^+(k, u)\,\partial_1\varphi\bigr) \ge 0
   \end{aligned}
   $$
6. (Symmetries) Let $u$ be an entropy solution for $F$ on $E_T$.
   - (i) If $\lambda \ne 0$, $\mu > 0$, $x_0 \in \mathbb{R}$ and $s_0 \in [0, T)$, the function whose value at $(x, t)$ is $u(\lambda x + x_0, \mu t + s_0)$ is an entropy solution for $\frac{\mu}{\lambda}F$ on $E_{(T - s_0)/\mu}$ (with $(T - s_0)/\mu = \infty$ if $T = \infty$). In particular $u(x + x_0, t + s_0)$, and $u(\lambda x, \lambda t)$ for $\lambda > 0$, are entropy solutions for $F$, and $u(-x, t)$ is one for $-F$.
   - (ii) $-u$ is an entropy solution for the flux function whose value at $s$ is $-F(-s)$.
7. (Range of values) Let $\alpha \le \beta$ and suppose that all values of $u$ lie in $[\alpha, \beta]$. If $u$ satisfies (a) and the inequality in (b) for all $k \in [\alpha, \beta]$, then $u$ is an entropy solution. If $G : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz and there is a real $c$ with $G(s) = F(s) + c$ for all $s \in [\alpha, \beta]$, then $u$ is an entropy solution for $F$ if and only if it is one for $G$.
8. (Joining in time) Let $u$ be an entropy solution on $E_T$ with initial value $f$, let $0 < s_0 < T$, and let $w$ be an entropy solution on $E_{T''}$ such that $w(\cdot, 0)$ is almost equal to $u(\cdot, s_0)$. The function defined by $u(x, t)$ for $t < s_0$ and by $w(x, t - s_0)$ for $s_0 \le t < s_0 + T''$ is an entropy solution on $E_{s_0 + T''}$ with initial value $f$.
9. (Almost equal functions) If $u$ is an entropy solution and $v \in \mathfrak{B}_T$ is almost equal to $u$, then $v$ is also an entropy solution.
10. (Limits) Let $M > 0$ and suppose that, for every natural number $m$, $F_m : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz, $u_m$ is an entropy solution for $F_m$ on $E_T$, and $|u_m| \le M$. If $\sup_{|s| \le M} |F_m(s) - F(s)| \to 0$ as $m \to \infty$, and $u \in \mathfrak{B}_T$ satisfies $|u| \le M$ and $\int_B |u_m - u| \to 0$ for every nondegenerate closed box $B$ contained in $G_T$, then $u$ is an entropy solution for $F$.
:::

## 직관

약한 해는 여럿일 수 있습니다. 어떤 것을 골라야 할지 정하려면 미분가능한 해가 지키는 것 가운데 약한 해의 등식보다 강한 것을 찾으면 됩니다. 미분가능한 해에서는 $u$만이 아니라 $\eta(u)$도 보존됩니다. 방정식에 $\eta'(u)$를 곱하면 $\partial_2(\eta(u)) + \partial_1(q_\eta(u)) = 0$이 되기 때문입니다. 충격파가 생기면 이 등식은 깨집니다. 그래도 한쪽 방향은 남습니다. 볼록함수 $\eta$로 잰 양은 충격파에서 줄어들 수는 있어도 늘어나지는 않는다고 요구하는 것이 엔트로피 조건입니다.

볼록함수는 아주 많지만 $|s - k|$ 꼴만 보면 충분합니다. (3)의 (i)이 말하듯이 볼록함수는 구간 위에서 이런 꺾은 함수를 $\eta''(k)$의 무게로 모은 것에 일차식을 더한 것이고, 일차식의 몫은 약한 해의 등식이 맡습니다. 정의를 $|u - k|$로 적어 두면 $k$가 상수인 해라는 점이 쓸모를 냅니다. 부등식 (나)는 해 $u$와 상수인 해 $k$의 거리가 적분의 뜻으로 저절로 늘지 않는다는 말입니다. 그래서 $k$를 다른 해의 값으로 바꾸어 넣을 수만 있다면 두 해를 견주게 됩니다.

기체의 물리에서는 충격파를 지날 때 엔트로피가 늘어난다고 말합니다. 물리의 엔트로피는 오목하고 여기서 쓰는 $\eta$는 볼록하므로 방향이 거꾸로 적힌 것뿐입니다.

## 증명

:::idea
$k$를 $u$의 값보다 크게, 또 작게 잡으면 절댓값이 풀려 약한 해의 등식이 나온다. 볼록함수의 부등식은 $k$마다의 부등식에 $\eta''(k) \ge 0$을 곱해 적분한 것이고, 거꾸로 $|s - k|$는 두 번 연속미분가능한 볼록함수의 고른 극한이다. 나머지는 시험함수나 변수를 바꾸는 일이다.
:::

:::hint
$k > \sup|u|$이면 $|u - k| = k - u$이고 $q_F(u, k) = F(k) - F(u)$이다. 상수의 적분 $\int_{G_T} (k\,\partial_2\varphi + F(k)\,\partial_1\varphi)$는 얼마인가?
:::

:::hint
(3)의 (i)은 오른쪽을 $s$로 나누어 $\int_\alpha^s$와 $\int_s^\beta$로 쓰고 부분적분으로 계산한다. (ii)에서 $|s - k|$를 어림할 때는 $|s - r|$를 $r$에 대하여 $k$ 둘레에서 평균한다.
:::

:::proof
"이어짐 (1)"은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 번호이고 "약한 해 (1)"은 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 번호이다. 먼저 약한 해 (2)의 (i)에서 $v$, $w$를 상수로 두면 모든 실수 $c$, $c'$과 모든 $\varphi \in C_c^1(G_T)$에서
$$
\int_{G_T} (c\,\partial_2\varphi + c'\,\partial_1\varphi) = 0
$$
이다. 이것을 (상수)로 인용한다.

**앞의 주장들.** $F$가 연속미분가능하면 [[mean-value-theorem|평균값 정리]]에 의해 $\max_{[\alpha, \beta]}|F'|$은 $[\alpha, \beta]$에서의 립시츠 상수이다. $q_F$, $q_F^+$의 값과 대칭, 합, 선형은 경우를 나누면 나온다. $q_F^+$를 첫 변수로 보면 $F(\max(a, b)) - F(b)$이고 $a$가 $b$에서 $b'$으로 움직일 때 $\max$는 $|b - b'|$ 이하로 움직이므로 어림이 나온다. 둘째 변수 $b$로 보면 $b \le a$에서 $F(a) - F(b)$, $b \ge a$에서 $0$이다. $b$, $b'$이 $a$의 같은 쪽에 있으면 어림은 분명하고, $b < a < b'$이면 차이는 $|F(a) - F(b)| \le \Lambda(a - b) \le \Lambda|b - b'|$이다. $q_F$도 첫 변수로 보면 $a \ge b$에서 $F(a) - F(b)$, $a \le b$에서 $F(b) - F(a)$이므로, 같은 쪽의 두 점에서는 분명하고 다른 쪽의 두 점에서는 $b$를 거쳐 가는 두 차이를 더한다. 둘째 변수는 대칭에서 나온다. $b' = a$로 두면 크기의 어림이 나온다. 그러므로 $q_F$, $q_F^+$는 $\mathbb{R}^2$에서 연속이고, 이어짐 (1)에 의해 (나)와 (5)의 피적분함수에 나오는 $u$의 함수는 모두 $\mathfrak{B}_T$의 원소이다. $F$가 연속미분가능하면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]에 의해 $q_\eta' = \eta''F + \eta'F' - \eta''F = \eta'F'$이다.

**(1).** $|u| \le M$인 $M$을 잡고 $k = M + 1$로 두면 (나)와 (상수)에서 $-\int_{G_T} (u\,\partial_2\varphi + F(u)\,\partial_1\varphi) \ge 0$이고, $k = -(M + 1)$로 두면 $|u - k| = u - k$, $q_F(u, k) = F(u) - F(k)$이므로 반대 부등식이 나온다. 그래서 $0 \le \varphi$이면 $\int_{G_T} (u\,\partial_2\varphi + F(u)\,\partial_1\varphi) = 0$이다. 일반의 $\varphi \in C_c^1(G_T)$가 콤팩트 집합 $K \subseteq G_T$ 밖에서 $0$이면, [[smooth-bump-functions|범프 함수]]의 (4)에 의해 $K$에서 $1$이고 $0$ 이상인 $\chi \in C_c^\infty(G_T)$가 있다. $c = \sup|\varphi|$라 하면 $\varphi + c\chi$와 $c\chi$는 $0$ 이상인 시험함수이므로 두 식의 차가 $\varphi$의 식이다. $F$가 연속이므로 $F(u) \in \mathfrak{B}_T$이고, $u$는 약한 해이다.

**(2).** $\varphi \in C_c^1(\mathbb{R}^2)$, $0 \le \varphi$에 대하여
$$
\begin{aligned}
g(t) &= \int_{\mathbb{R}} v(x, t)\varphi(x, t)\,dx, \\
H(t) &= \int_{\mathbb{R}} (v\,\partial_2\varphi + w\,\partial_1\varphi)(x, t)\,dx
\end{aligned}
$$
로 둔다. 이어짐 (1)과 (2)에 의해 $g$와 $H$는 $[0, T)$에서 유계이고 연속이며, 시각 구간 위의 이차원의 적분은 이것들의 시각에 대한 적분이다. 시각 구간 꼴이 성립하고 $\varphi \in C_c^1(G_T)$이면, $\varphi$가 시각 $t_0$ 이하와 $t_1$ 이상에서 $0$이 되게 $0 < t_0 < t_1 < T$를 잡아 첫 부등식을 얻는다. 거꾸로 첫 부등식을 가정하고 $0 < t_0 < t_1 < T$라 하자. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 $n = 1$의 핵 $\varrho_\delta$로
$$
\begin{aligned}
&\chi_\delta(t) = \int_{-\infty}^t \bigl(\varrho_\delta(r - t_0) \\
&\qquad - \varrho_\delta(r - t_1)\bigr)\,dr
\end{aligned}
$$
를 만든다. $\delta$가 작으면 $0 \le \chi_\delta \le 1$이고, $\chi_\delta$는 $[t_0 - \delta, t_1 + \delta] \subseteq (0, T)$ 밖에서 $0$, $[t_0 + \delta, t_1 - \delta]$에서 $1$이다. $0$ 이상인 시험함수 $\chi_\delta(t)\varphi(x, t)$를 넣으면
$$
\int_0^T \chi_\delta H\,dt + \int_0^T \chi_\delta' g\,dt \ge 0
$$
이고, $g$가 연속이고 $H$가 유계이므로 $\delta \to 0$일 때 $\int_{t_0}^{t_1} H + g(t_0) - g(t_1) \ge 0$이 된다. $t_0 = 0$인 경우는 $t_0 \to 0$의 극한이다. 엔트로피 해에 관한 둘째 문장은 $v = |u - k|$, $w = q_F(u, k)$로 둔 것이고, 마지막 부등식은 $t_0 = 0$이고 $\varphi(\cdot, t_1) = 0$인 경우이다.

**(3).** (i) $s \in [\alpha, \beta]$라 하자. 첫 식의 오른쪽의 적분에 $\frac{1}{2}$을 곱한 것을 $P(s)$라 하면
$$
\begin{aligned}
2P(s) &= \int_\alpha^s (s - k)\eta''(k)\,dk \\
&\quad + \int_s^\beta (k - s)\eta''(k)\,dk
\end{aligned}
$$
이고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]로 미분하면
$$
\begin{aligned}
2P'(s) &= \int_\alpha^s \eta'' - \int_s^\beta \eta'' \\
&= 2\eta'(s) - \eta'(\alpha) - \eta'(\beta)
\end{aligned}
$$
이다. 곧 $(\eta - P)' = c$이므로 첫 식이 나온다. 둘째 식에서는 $k \le s$이면 $q_F(s, k) = F(s) - F(k)$, $k \ge s$이면 $q_F(s, k) = F(k) - F(s)$이므로
$$
\begin{aligned}
&\frac{1}{2}\int_\alpha^\beta q_F(s, k)\eta''(k)\,dk \\
&= F(s)\bigl(\eta'(s) - c\bigr) \\
&\quad - \frac{1}{2}\int_\alpha^s F\eta'' + \frac{1}{2}\int_s^\beta F\eta'' \\
&= F(s)\eta'(s) - cF(s) \\
&\quad - \int_\alpha^s F\eta'' + \frac{1}{2}\int_\alpha^\beta F\eta''
\end{aligned}
$$
이다. 이것은 $q_\eta(s) - cF(s)$와 $s$에 따르지 않는 수만큼 다르다.

(ii) $u$가 엔트로피 해라 하고, $u$의 값을 모두 담는 $[\alpha, \beta]$를 $\alpha < \beta$가 되게 잡는다. $0 \le \varphi \in C_c^1(G_T)$라 하자. $(k, x, t)$에서의 값이
$$
\begin{aligned}
&\eta''(k)\bigl(|u(x, t) - k|\,\partial_2\varphi(x, t) \\
&\quad + q_F(u(x, t), k)\,\partial_1\varphi(x, t)\bigr)
\end{aligned}
$$
인 함수는 $(\alpha, \beta) \times G_T$에서 상자마다 적분가능하다. 좌표 $k$와 $u(x, t)$가 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 그렇고, 나머지는 [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv), (v)에서 나오기 때문이다($q_F$는 $F(\max) - F(\min)$이다). 이 함수는 유계이고 콤팩트 집합 밖에서 $0$이므로 반복적분의 (3)에 의해 두 순서의 단면 조건을 만족하고, [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)에 의해 적분의 순서를 바꿀 수 있다. (나)의 왼쪽을 $J(k)$라 하면 (i)과 (상수)에 의해
$$
\begin{aligned}
&\int_{G_T} \bigl(\eta(u)\,\partial_2\varphi + q_\eta(u)\,\partial_1\varphi\bigr) \\
&= \frac{1}{2}\int_\alpha^\beta \eta''(k)J(k)\,dk \\
&\quad + c\int_{G_T} \bigl(u\,\partial_2\varphi + F(u)\,\partial_1\varphi\bigr)
\end{aligned}
$$
이다. 마지막 적분은 (1)에 의해 $0$이고, $J(k) \ge 0$이며 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에 의해 $\eta'' \ge 0$이므로 전체가 $0$ 이상이다.

거꾸로 모든 $\eta$에서 부등식이 성립한다고 하자. $k$와 $\delta > 0$에 대하여
$$
\eta_\delta(s) = \int_{k - \delta}^{k + \delta} |s - r|\,\varrho_\delta(r - k)\,dr
$$
로 둔다. (i)에서와 같이 미분하면 $\eta_\delta$는 두 번 연속미분가능하고 $\eta_\delta''(s) = 2\varrho_\delta(s - k) \ge 0$이며, $s \le k - \delta$에서 $\eta_\delta' = -1$, $s \ge k + \delta$에서 $\eta_\delta' = 1$이다. $u$의 값과 $k \pm \delta$($0 < \delta \le 1$)를 모두 담는 $[\alpha, \beta]$에서 (i)을 $\eta_\delta$에 쓰면 $c = 0$이고, 어떤 상수 $c_1$에 대하여
$$
\begin{aligned}
&q_{\eta_\delta}(s) - c_1 \\
&\quad = \int_{k - \delta}^{k + \delta} q_F(s, r)\,\varrho_\delta(r - k)\,dr
\end{aligned}
$$
이다. $[\alpha, \beta]$에서의 립시츠 상수를 $\Lambda$라 하면 $[\alpha, \beta]$에서
$$
\begin{gathered}
|\eta_\delta(s) - |s - k|| \le \delta, \\
|q_{\eta_\delta}(s) - c_1 - q_F(s, k)| \le \Lambda\delta
\end{gathered}
$$
이다. $\eta_\delta$의 부등식에서 (상수)로 $c_1$을 지우고 $\delta \to 0$으로 보내면 (나)가 나온다.

**(4).** 이어짐 (2)의 (i)에 의해 $u \in \mathfrak{B}_T$이다. $\eta$가 두 번 연속미분가능한 볼록함수라 하자. $s$에서의 값이 $\int_0^s \eta''F$인 함수는 연속미분가능하고 그 도함수는 $\eta''F$이므로, $q_\eta(u) = \eta'(u)F(u) - \int_0^u \eta''F$는 $G_T$에서 연속미분가능하고
$$
\begin{aligned}
\partial_1(q_\eta(u)) &= \eta''(u)\,\partial_1 u\,F(u) \\
&\quad + \eta'(u)\,\partial_1(F(u)) \\
&\quad - \eta''(u)F(u)\,\partial_1 u \\
&= \eta'(u)\,\partial_1(F(u))
\end{aligned}
$$
이다. 따라서 $\partial_2(\eta(u)) + \partial_1(q_\eta(u)) = \eta'(u)\bigl(\partial_2 u + \partial_1(F(u))\bigr) = 0$이고, 약한 해 (2)의 (i)에 의해 모든 $\varphi \in C_c^1(G_T)$에서 (3)의 (ii)의 적분은 $0$이다. (3)에 의해 $u$는 엔트로피 해이다. (나)가 등식이라는 것은 위의 $\eta_\delta$에서 $\delta \to 0$으로 보낸 것이다.

**(5).** 경우를 나누어 보면 모든 실수 $a$, $k$에서
$$
\begin{aligned}
2(a - k)^+ &= |a - k| + a - k, \\
2q_F^+(a, k) &= q_F(a, k) \\
&\quad + F(a) - F(k), \\
2(k - a)^+ &= |a - k| - a + k, \\
2q_F^+(k, a) &= q_F(a, k) \\
&\quad - F(a) + F(k)
\end{aligned}
$$
이다. $u$가 엔트로피 해이면 (1)과 (상수)에 의해 (5)의 두 적분은 모두 (나)의 적분의 $\frac{1}{2}$이므로 $0$ 이상이다. 거꾸로 두 부등식을 더하면 $(a - k)^+ + (k - a)^+ = |a - k|$와 $q_F^+(a, k) + q_F^+(k, a) = q_F(a, k)$에 의해 (나)가 된다.

**(6).** (i) $z(x, t) = u(\lambda x + x_0, \mu t + s_0)$이라 하고 $T' = (T - s_0)/\mu$라 하자. 이어짐 (3)의 (i)에 의해 $z \in \mathfrak{B}_{T'}$이다. $0 \le \varphi \in C_c^1(G_{T'})$에 대하여 $\psi(\lambda x + x_0, \mu t + s_0) = \varphi(x, t)$로 정하고 $0$으로 늘인 $\psi$는 $C_c^1(G_T)$의 원소이고 $0$ 이상이다. $\partial_2\varphi = \mu\,\partial_2\psi$, $\partial_1\varphi = \lambda\,\partial_1\psi$이고 $q_{(\mu/\lambda)F} = \frac{\mu}{\lambda}q_F$이므로, 변수 바꾸기의 (5)에 의해
$$
\begin{aligned}
&\int_{G_{T'}} \bigl(|z - k|\,\partial_2\varphi \\
&\qquad + \tfrac{\mu}{\lambda}q_F(z, k)\,\partial_1\varphi\bigr) \\
&= \frac{1}{|\lambda|}\int_{G_T} \bigl(|u - k|\,\partial_2\psi \\
&\qquad + q_F(u, k)\,\partial_1\psi\bigr) \ge 0
\end{aligned}
$$
이다.

(ii) $\widehat{F}(s) = -F(-s)$라 하면 $|-u - k| = |u - (-k)|$이고
$$
\begin{aligned}
&q_{\widehat{F}}(-u, k) \\
&= F(\max(u, -k)) \\
&\quad - F(\min(u, -k)) \\
&= q_F(u, -k)
\end{aligned}
$$
이므로 $-u$의 $k$에서의 부등식은 $u$의 $-k$에서의 부등식이다.

**(7).** $k > \beta$이면 (나)의 적분은 (상수)에 의해 $-\int_{G_T} (u\,\partial_2\varphi + F(u)\,\partial_1\varphi)$이고, 이것은 $k = \beta$에서의 적분과 같다. $k < \alpha$이면 (나)의 적분은 $\int_{G_T} (u\,\partial_2\varphi + F(u)\,\partial_1\varphi)$이고 $k = \alpha$에서의 적분과 같다. 그래서 첫 문장이 나온다. $k \in [\alpha, \beta]$이면 $q_G(u, k) = q_F(u, k)$이므로 둘째 문장이 나온다.

**(8).** 이어 붙인 함수 $z$는 이어짐 (3)의 (ii)에 의해 $\mathfrak{B}_{s_0 + T''}$의 원소이다. $0 \le t_0 < t_1 < s_0 + T''$일 때 (2)의 부등식은, $t_1 \le s_0$이면 $u$의 것이고 $t_0 \ge s_0$이면 시각을 옮긴 $w$의 것이며, $t_0 < s_0 < t_1$이면 $[t_0, s_0]$과 $[s_0, t_1]$에서의 두 부등식을 더한 것이다. 시각 $s_0$의 두 단면은 거의 같으므로 $|u(\cdot, s_0) - k|$와 $|w(\cdot, 0) - k|$에 연속함수를 곱한 적분은 서로 같다.

**(9).** 이어짐 (4)에 의해 $|u - k|$와 $|v - k|$, $q_F(u, k)$와 $q_F(v, k)$는 거의 같으므로 (나)의 적분이 서로 같다.

**(10).** (7)에 의해 $|k| \le M$인 $k$만 보면 된다. $[-M, M]$에서의 $F$의 립시츠 상수를 $\Lambda$라 하고 $e_m = \sup_{|s| \le M} |F_m(s) - F(s)|$라 하면
$$
\begin{aligned}
&|q_{F_m}(u_m, k) - q_F(u, k)| \\
&\quad \le 2e_m + \Lambda|u_m - u|
\end{aligned}
$$
이고 $||u_m - k| - |u - k|| \le |u_m - u|$이다. $\varphi$는 $G_T$에 포함되는 비퇴화 닫힌 상자 하나의 밖에서 $0$이므로 $u_m$의 부등식의 왼쪽은 $u$의 것으로 수렴하고, $0$ 이상인 수의 극한은 $0$ 이상이다.
:::

## 예시와 반례

:::example[버거스 방정식의 충격파]
$F(s) = \frac{1}{2}s^2$이고 $x < t/2$이면 $u = 1$, $x \ge t/2$이면 $u = 0$이라 합시다. $k \in [0, 1]$이면 왼쪽에서 $|u - k| = 1 - k$, $q_F(u, k) = \frac{1 - k^2}{2}$이고 오른쪽에서 $|u - k| = k$, $q_F(u, k) = \frac{k^2}{2}$입니다. 두 쪽에서 상수이므로 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 (5)의 (ii)를 이 두 함수에 쓸 수 있고
$$
\begin{aligned}
J &= \frac{1}{2}\bigl(k - (1 - k)\bigr) \\
&\quad - \Bigl(\frac{k^2}{2} - \frac{1 - k^2}{2}\Bigr) \\
&= k(1 - k) \ge 0
\end{aligned}
$$
입니다. (7)에 의해 $k \in [0, 1]$만 보면 되므로 $u$는 엔트로피 해입니다.
:::

:::counterexample[팽창 충격파]
같은 유량함수에서 $x < t/2$이면 $u = 0$, $x \ge t/2$이면 $u = 1$이라 합시다. 약한 해이지만 두 쪽의 값이 바뀌어 위의 $J$가 $-k(1 - k)$가 됩니다. $k = \frac{1}{2}$이면 $J = -\frac{1}{4} < 0$이므로 엔트로피 해가 아닙니다. 직선 $x = t/2$의 어떤 점에서 양수인 $0$ 이상의 시험함수를 쓰면 (나)의 왼쪽이 음수입니다.
:::

:::example[유량함수가 일차식일 때의 크루시코프 유량]
$F(s) = cs$이면 $q_F(a, k) = c|a - k|$입니다. $f$가 유계이고 상자마다 적분가능할 때 $u(x, t) = f(x - ct)$로 둡시다. $y = x - ct$로 바꾸면 (나)의 왼쪽은 $|f(y) - k|$에 $\frac{d}{dt}\varphi(y + ct, t)$를 곱해 적분한 것이 됩니다. $y$를 정하고 시각으로 먼저 적분하면 $0$이므로 (나)는 등식으로 성립하고 $u$는 엔트로피 해입니다.
:::

:::counterexample[볼록함수 하나만으로 정한 부등식]
$F(s) = \frac{1}{2}s^2$, $\eta(s) = s$이면 $\eta'' = 0$이므로 $q_\eta(s) = F(s) = \frac{1}{2}s^2$이고 부등식은 모든 약한 해에서 등식으로 성립합니다. 일차식은 볼록함수이지만 팽창 충격파를 걸러 내지 못합니다. (3)의 (ii)가 볼록함수를 모두 요구하는 까닭이 여기에 있습니다.
:::

## 확인 질문

:::check[$F(s) = \frac{1}{2}s^2$이고 $\eta(s) = s^2$이면 $q_\eta$는 무엇인가?]
$q_\eta(s) = 2s \cdot \frac{s^2}{2} - \int_0^s 2 \cdot \frac{r^2}{2}\,dr = s^3 - \frac{s^3}{3} = \frac{2}{3}s^3$입니다. 도함수는 $2s^2 = \eta'(s)F'(s)$입니다.
:::

:::check[$u$가 버거스 방정식의 엔트로피 해이면 $-u(-x, t)$도 그런가?]
그렇습니다. (6)의 (i)에서 $\lambda = -1$로 두면 $u(-x, t)$는 유량함수 $-\frac{1}{2}s^2$의 엔트로피 해입니다. 여기에 (ii)를 쓰면 $-u(-x, t)$의 유량함수는 $-\bigl(-\frac{1}{2}(-s)^2\bigr) = \frac{1}{2}s^2$입니다. $-u(x, t)$만으로는 유량함수가 $-\frac{1}{2}s^2$으로 바뀝니다.
:::

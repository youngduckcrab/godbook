---
title: 충격파의 엔트로피 조건
title_en: Entropy Conditions for Shocks
aliases: [올레이닉 조건, 랙스 조건, Oleinik condition, Lax shock condition, entropy condition for shocks]
kind: theorem
field: partial-differential-equations
msc: ["35L67", "35L65"]
level: grad
summary: 조각마다 매끄러운 약한 해가 엔트로피 해인 것은 뛰는 점마다 두 값 사이에서 유량함수의 그래프가 현의 정해진 쪽에 있을 때임을 증명한다. 특성곡선이 충격파로 들어간다는 랙스 조건은 여기서 나오고, 볼록한 유량함수에서는 거꾸로도 성립한다.
requires: [weak-solution-of-a-conservation-law, rankine-hugoniot-condition, nonuniqueness-of-weak-solutions, entropy-solution, mollification-in-l2, convex-function, convexity-by-derivatives, derivative]
proof: full
sources:
  - ref: bressan-conservation-laws-past-and-future
    loc: "2.3 절, 식 (2.15)–(2.18) (p.5–7)"
    checked: original
    note: "출처는 충격파의 중간에 값 하나를 끼워 넣어도 안정한지를 물어 (2.16)과, 그래프와 현의 위치로 적은 조건을 얻는다. 이 조건이 모든 상수에 대한 엔트로피 부등식과 같다는 (1)의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Shock Waves 소절의 Lax Shock Condition (693–792행), Existence and Uniqueness 소절 끝 (1432–1453행), Entropy Pairs 소절의 보조정리 (2925–2937행), 올레이닉 조건을 적은 문단 (3283–3302행)"
    checked: original
    note: "출처는 랙스 조건을 순부등호로 적는다. 이 항목의 (3)은 등호를 허용한 꼴이다. 1432–1453행은 이계도함수가 양수인 유량함수에서 왼쪽 값이 더 크면 랙스 조건이 나온다는 것을 보인다. 2925–2937행의 보조정리는 엔트로피 짝 하나에 대한 부등식에서 불연속인 곡선 위의 부등식을 얻는다. (5)의 왼쪽은 그 부등식의 왼쪽에 s²/2 와 s³/3 을 넣은 것과 같다. 3283–3302행은 올레이닉 조건을 (2)의 두 기울기 부등식으로 적고, 그것이 랙스 조건을 함의하며 거꾸로는 일반적으로 참이 아니라고 적는다. 예시 '초깃값이 계단일 때의 두 약한 해'는 출처의 예(548–607행)와 같은 것이고, 출처도 716–724행에서 랙스 조건으로 희박파를 고른다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Burgers.ipynb 칸 24–26, Traffic_flow.ipynb 칸 25–26"
    checked: original
    note: "특성곡선이 모이는 곳에서 충격파가, 벌어지는 곳에서 희박파가 생긴다는 설명을 직관과 예에 참고했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F : \mathbb{R} \to \mathbb{R}$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이고, $E_T$, $G_T$, 엔트로피 해와 크루시코프 유량 $q_F$도 그 항목의 것이다. $u : E_T \to \mathbb{R}$는 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 뜻으로 $Z$ 밖에서 조각마다 매끄럽고, 곡선점 $p$에서의 두 쪽의 값 $u^-(p)$(왼쪽), $u^+(p)$(오른쪽)와 곡선의 빠르기 $\gamma'(t_0)$도 그 항목의 것이다. 이 정리에서는 $p$를 정해 놓고 $u^-$, $u^+$로, 빠르기를 $\sigma$로 줄여 쓴다.

**현과 올레이닉 조건.** $u^- \ne u^+$일 때
$$
\begin{aligned}
L(k) &= F(u^-) \\
&\quad + \frac{F(u^+) - F(u^-)}{u^+ - u^-}(k - u^-)
\end{aligned}
$$
로 둔다. $L$의 그래프는 $F$의 그래프의 두 점 $(u^{\pm}, F(u^{\pm}))$를 잇는 직선이다. 곡선점 $p$에서 **올레이닉 조건**(Oleinik condition)이 성립한다는 것은 정확히 다음 셋 가운데 하나가 성립할 때이다.

- $u^- = u^+$이다.
- $u^- < u^+$이고 $u^- < k < u^+$인 모든 $k$에서 $F(k) \ge L(k)$이다.
- $u^- > u^+$이고 $u^+ < k < u^-$인 모든 $k$에서 $F(k) \le L(k)$이다.

다음이 성립한다.

1. (충격파의 엔트로피 조건) $u$가 엔트로피 해인 것은 정확히 $u$가 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]이고 모든 곡선점에서 올레이닉 조건이 성립할 때이다.
2. (기울기로 적은 꼴) $p$가 곡선점이고 $u^- \ne u^+$이며 $\sigma(u^+ - u^-) = F(u^+) - F(u^-)$라 하자. 다음 세 조건은 서로 같은 말이다.
   - (가) $p$에서 올레이닉 조건이 성립한다.
   - (나) $u^-$와 $u^+$ 사이의 모든 $k$에서 $\dfrac{F(k) - F(u^-)}{k - u^-} \ge \sigma$이다.
   - (다) $u^-$와 $u^+$ 사이의 모든 $k$에서 $\sigma \ge \dfrac{F(u^+) - F(k)}{u^+ - k}$이다.
3. (**랙스 조건**, Lax condition) (2)의 가정에 더해 $F$가 $u^-$와 $u^+$에서 [[derivative|미분가능]]하다고 하자.
   - (i) 올레이닉 조건이 성립하면 $F'(u^-) \ge \sigma \ge F'(u^+)$이다.
   - (ii) $F$가 $u^-$와 $u^+$를 끝점으로 하는 닫힌구간에서 [[convex-function|볼록]]하거나 오목하면 (i)의 거꾸로도 성립한다.
4. (볼록한 유량함수) $u^- \ne u^+$이고, $F$가 $u^-$와 $u^+$를 끝점으로 하는 닫힌구간 $I$에서 볼록하다고 하자. 올레이닉 조건이 성립하는 것은 정확히 $u^- > u^+$이거나 $F$가 $I$에서 일차 이하의 다항식일 때이다. $F$가 $I$에서 순볼록하면 그것은 정확히 $u^- > u^+$일 때이다. $F$가 $I$에서 오목하거나 순오목하면 같은 문장에서 $u^- > u^+$를 $u^- < u^+$로 바꾼 것이 성립한다.
5. (버거스 방정식) $F(s) = \frac{1}{2}s^2$이고 $\sigma = \frac{1}{2}(u^- + u^+)$이면
   $$
   \begin{aligned}
   &\sigma\Bigl(\frac{(u^+)^2}{2} - \frac{(u^-)^2}{2}\Bigr) \\
   &\quad - \Bigl(\frac{(u^+)^3}{3} - \frac{(u^-)^3}{3}\Bigr) \\
   &\quad = \frac{(u^- - u^+)^3}{12}
   \end{aligned}
   $$
   이다. 따라서 이 $F$의 약한 해 $u$가 엔트로피 해인 것은 정확히 $0 \le \varphi$인 모든 $\varphi \in C_c^1(G_T)$에서 $\int_{G_T} \bigl(\frac{1}{2}u^2\,\partial_2\varphi + \frac{1}{3}u^3\,\partial_1\varphi\bigr) \ge 0$일 때이다.
6. (랙스 조건만으로는 모자란다) $F(s) = (s^2 - 1)(s^2 - \frac{1}{4})$이고 $x < 0$이면 $u(x, t) = 1$, $x \ge 0$이면 $u(x, t) = -1$이라 하자. $u$는 약한 해이고 $F'(1) = \frac{3}{2} > 0 > -\frac{3}{2} = F'(-1)$이므로 랙스 조건이 순부등호로 성립하지만, $F(0) = \frac{1}{4} > 0 = L(0)$이므로 $u$는 엔트로피 해가 아니다.
:::

:::english
$F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz in the sense of the item on entropy pairs and entropy solutions, and $E_T$, $G_T$, entropy solutions and the Kruzkov flux $q_F$ are also those of that item. $u : E_T \to \mathbb{R}$ is piecewise smooth off $Z$ in the sense of the item on the Rankine–Hugoniot condition, and the two one-sided values $u^-(p)$ (left), $u^+(p)$ (right) at a curve point $p$ and the speed $\gamma'(t_0)$ of the curve are also those of that item. In this theorem we fix $p$ and abbreviate them by $u^-$, $u^+$, and the speed by $\sigma$.

**The chord and the Oleinik condition.** For $u^- \ne u^+$ put
$$
\begin{aligned}
L(k) &= F(u^-) \\
&\quad + \frac{F(u^+) - F(u^-)}{u^+ - u^-}(k - u^-).
\end{aligned}
$$
The graph of $L$ is the line joining the two points $(u^{\pm}, F(u^{\pm}))$ of the graph of $F$. The **Oleinik condition** holds at the curve point $p$ if and only if one of the following three holds.

- $u^- = u^+$.
- $u^- < u^+$, and $F(k) \ge L(k)$ for every $k$ with $u^- < k < u^+$.
- $u^- > u^+$, and $F(k) \le L(k)$ for every $k$ with $u^+ < k < u^-$.

The following hold.

1. (Entropy condition for shocks) $u$ is an entropy solution if and only if $u$ is a weak solution of the conservation law and the Oleinik condition holds at every curve point.
2. (Slope form) Let $p$ be a curve point with $u^- \ne u^+$ and $\sigma(u^+ - u^-) = F(u^+) - F(u^-)$. The following three conditions are equivalent.
   - (a) The Oleinik condition holds at $p$.
   - (b) $\dfrac{F(k) - F(u^-)}{k - u^-} \ge \sigma$ for every $k$ between $u^-$ and $u^+$.
   - (c) $\sigma \ge \dfrac{F(u^+) - F(k)}{u^+ - k}$ for every $k$ between $u^-$ and $u^+$.
3. (**Lax condition**) In addition to the assumptions of (2), let $F$ be differentiable at $u^-$ and $u^+$.
   - (i) If the Oleinik condition holds, then $F'(u^-) \ge \sigma \ge F'(u^+)$.
   - (ii) If $F$ is convex or concave on the closed interval with endpoints $u^-$ and $u^+$, the converse of (i) also holds.
4. (Convex flux functions) Let $u^- \ne u^+$ and let $F$ be convex on the closed interval $I$ with endpoints $u^-$ and $u^+$. The Oleinik condition holds if and only if $u^- > u^+$ or $F$ is a polynomial of degree at most one on $I$. If $F$ is strictly convex on $I$, this happens if and only if $u^- > u^+$. If $F$ is concave or strictly concave on $I$, the same sentences hold with $u^- > u^+$ replaced by $u^- < u^+$.
5. (Burgers' equation) If $F(s) = \frac{1}{2}s^2$ and $\sigma = \frac{1}{2}(u^- + u^+)$, then
   $$
   \begin{aligned}
   &\sigma\Bigl(\frac{(u^+)^2}{2} - \frac{(u^-)^2}{2}\Bigr) \\
   &\quad - \Bigl(\frac{(u^+)^3}{3} - \frac{(u^-)^3}{3}\Bigr) \\
   &\quad = \frac{(u^- - u^+)^3}{12}.
   \end{aligned}
   $$
   Hence a weak solution $u$ for this $F$ is an entropy solution if and only if $\int_{G_T} \bigl(\frac{1}{2}u^2\,\partial_2\varphi + \frac{1}{3}u^3\,\partial_1\varphi\bigr) \ge 0$ for every $\varphi \in C_c^1(G_T)$ with $0 \le \varphi$.
6. (The Lax condition alone is not enough) Let $F(s) = (s^2 - 1)(s^2 - \frac{1}{4})$, and let $u(x, t) = 1$ for $x < 0$ and $u(x, t) = -1$ for $x \ge 0$. Then $u$ is a weak solution, and the Lax condition holds with strict inequalities since $F'(1) = \frac{3}{2} > 0 > -\frac{3}{2} = F'(-1)$; but $F(0) = \frac{1}{4} > 0 = L(0)$, so $u$ is not an entropy solution.
:::

## 직관

왼쪽 값이 $u^-$, 오른쪽 값이 $u^+$인 계단 한가운데에 중간의 값 $k$인 얇은 층을 끼워 넣어 봅시다. 계단 하나가 둘로 나뉩니다. 뒤의 계단($u^-$에서 $k$로)은 빠르기가 $\frac{F(k) - F(u^-)}{k - u^-}$이고, 앞의 계단($k$에서 $u^+$로)은 $\frac{F(u^+) - F(k)}{u^+ - k}$입니다. 뒤의 것이 앞의 것보다 느리면 층은 점점 두꺼워지고 처음의 계단은 사라집니다. 뒤의 것이 더 빠르거나 같으면 층이 벌어지지 않고 계단이 유지됩니다. (2)는 엔트로피 조건이 바로 이 안정성이라는 것을 말합니다.

$k$를 $u^-$ 가까이로 보내면 뒤의 계단의 빠르기는 $F'(u^-)$, 곧 왼쪽에서 오는 특성곡선의 빠르기가 됩니다. 그래서 랙스 조건은 양쪽의 특성곡선이 시간이 흐르면서 충격파로 들어간다는 뜻입니다. 그림에서 특성곡선이 충격파에서 나오고 있다면 그 해는 잘못 고른 것입니다. 다만 랙스 조건은 두 끝의 가까이만 보므로, 그래프가 두 끝 사이에서 여러 번 굽으면 모자랍니다.

## 증명

:::idea
정의의 부등식을 랭킨–위고니오 조건의 (5)로 뛰는 점마다의 부호로 옮긴다. $|u - k|$는 미분가능하지 않을 수 있으므로 먼저 두 번 연속미분가능한 볼록함수로 하고, $k$마다의 부호를 $\eta''(k)$의 무게로 적분한 것이 볼록함수의 부호라는 사실로 $k$마다의 조건을 얻는다.
:::

:::hint
$u^- < k < u^+$일 때 $\sigma(|u^+ - k| - |u^- - k|)$와 $q_F(u^+, k) - q_F(u^-, k)$를 절댓값 없이 쓰고, $\sigma(u^+ - u^-) = F(u^+) - F(u^-)$로 $u^+$를 지워 보라.
:::

:::proof
"RH (5)"는 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 번호이고 "엔트로피 (3)"은 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 번호이다. RH (1)에 의해 $u \in \mathfrak{B}_T$이고, $F$가 연속이므로 곡선점에서 $F(u)^{\pm} = F(u^{\pm})$이다.

**$k$마다의 부호.** 곡선점 $p$에서 $\sigma(u^+ - u^-) = F(u^+) - F(u^-)$라 하고, 실수 $k$에 대하여
$$
\begin{aligned}
J_k &= \sigma\bigl(|u^+ - k| - |u^- - k|\bigr) \\
&\quad - \bigl(q_F(u^+, k) - q_F(u^-, k)\bigr)
\end{aligned}
$$
로 둔다. $k$가 $u^-$와 $u^+$보다 모두 크거나 같으면 $J_k = -\sigma(u^+ - u^-) + F(u^+) - F(u^-) = 0$이고, 모두 작거나 같으면 부호만 바뀌어 $0$이다. $u^- < k < u^+$이면
$$
\begin{aligned}
J_k &= \sigma(u^+ + u^- - 2k) \\
&\quad - F(u^+) - F(u^-) + 2F(k) \\
&= 2\bigl(F(k) - F(u^-) \\
&\qquad - \sigma(k - u^-)\bigr) \\
&= 2\bigl(F(k) - L(k)\bigr)
\end{aligned}
$$
이고, $u^+ < k < u^-$이면 두 항의 부호가 모두 바뀌어 $J_k = -2(F(k) - L(k))$이다. 그러므로 $p$에서의 올레이닉 조건은 정확히 모든 실수 $k$에서 $J_k \ge 0$이라는 것이다.

**(1).** 엔트로피 해는 엔트로피 (1)에 의해 약한 해이므로 $u$가 약한 해라고 가정해도 된다. 그러면 RH (2)에 의해 $G_T - Z$에서 $\partial_2 u + \partial_1(F(u)) = 0$이고 곡선점마다 $\sigma(u^+ - u^-) = F(u^+) - F(u^-)$이다. $\eta$를 두 번 연속미분가능한 볼록함수라 하고 $v = \eta(u)$, $w = q_\eta(u) = \eta'(u)F(u) - \int_0^u \eta''F$로 둔다. $v$와 $w$는 $u$의 연속함수이므로 유계이고 $E_T - Z$에서 연속이며 곡선점에서 양쪽으로 연속으로 늘어난다. $G_T - Z$에서는 연속미분가능하고
$$
\begin{aligned}
\partial_2 v + \partial_1 w &= \eta'(u)\,\partial_2 u \\
&\quad + \eta''(u)F(u)\,\partial_1 u \\
&\quad + \eta'(u)\,\partial_1(F(u)) \\
&\quad - \eta''(u)F(u)\,\partial_1 u = 0
\end{aligned}
$$
이다. RH (5)의 (ii)에 의해, 이 $\eta$에 대한 엔트로피 (3)의 (ii)의 부등식이 $0 \le \varphi$인 모든 시험함수에서 성립하는 것은 정확히 모든 곡선점에서
$$
\begin{aligned}
J_\eta &= \sigma\bigl(\eta(u^+) - \eta(u^-)\bigr) \\
&\quad - \bigl(q_\eta(u^+) - q_\eta(u^-)\bigr) \ge 0
\end{aligned}
$$
일 때이다. $u^{\pm}$를 모두 담는 구간 $[\alpha, \beta]$($\alpha < \beta$)에서 엔트로피 (3)의 (i)의 두 식을 넣으면, 상수는 지워지고 $c$가 붙은 항은 $c\bigl(\sigma(u^+ - u^-) - F(u^+) + F(u^-)\bigr) = 0$이므로
$$
J_\eta = \frac{1}{2}\int_\alpha^\beta \eta''(k)J_k\,dk
$$
이다.

모든 곡선점에서 올레이닉 조건이 성립하면 $J_k \ge 0$이고 $\eta'' \ge 0$이므로 $J_\eta \ge 0$이다. 이것이 모든 $\eta$에서 성립하므로 엔트로피 (3)의 (ii)에 의해 $u$는 엔트로피 해이다. 거꾸로 어떤 곡선점과 $k_0$에서 $J_{k_0} < 0$이라 하자. $k_0$은 $u^-$와 $u^+$ 사이에 있다. $J_k$는 $k$에 대하여 연속이므로 $|k - k_0| \le \delta$인 모든 $k$에서 $J_k < 0$이고 $[k_0 - \delta, k_0 + \delta] \subseteq [\alpha, \beta]$인 $\delta > 0$이 있다. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 일차원의 핵 $\varrho_\delta$로 $\eta(s) = \int_0^s \int_0^r \varrho_\delta(k - k_0)\,dk\,dr$로 두면 $\eta'' = \varrho_\delta(\cdot - k_0) \ge 0$이고, [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에 의해 $\eta$는 볼록하며 $J_\eta < 0$이다. 그러므로 $u$는 엔트로피 해가 아니다.

**(2).** $L(k) = F(u^-) + \sigma(k - u^-) = F(u^+) + \sigma(k - u^+)$이다. $u^- < k < u^+$이면 $k - u^- > 0$이므로 $F(k) \ge L(k)$는 (나)와 같고, $u^+ - k > 0$이므로 $F(k) \ge F(u^+) - \sigma(u^+ - k)$는 (다)와 같다. $u^+ < k < u^-$이면 $k - u^- < 0$이므로 $F(k) \le L(k)$를 $k - u^-$로 나누어 (나)를 얻고, $u^+ - k < 0$이므로 $F(u^+) - F(k) \ge \sigma(u^+ - k)$를 나누어 (다)를 얻는다. 나눈 것을 다시 곱하면 거꾸로도 된다.

**(3).** (i) (나)에서 $k \to u^-$, (다)에서 $k \to u^+$로 보낸다.

(ii) $F$가 볼록하고 $F'(u^-) \ge \sigma$라 하자. $u^- > u^+$이면 볼록의 정의에서 사이의 모든 $k$에 대하여 $F(k) \le L(k)$이므로 올레이닉 조건이 성립한다. $u^- < u^+$이면 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (1)에 의해 $u^- < k < u^+$에서 $F(k) \ge F(u^-) + F'(u^-)(k - u^-) \ge L(k)$이다. 그 구간으로 제한한 $F$의 $u^-$에서의 미분계수는 $F'(u^-)$이다. $F$가 오목하면 $-F$에 볼록의 두 사실을 쓴다. $u^- < u^+$이면 $F(k) \ge L(k)$이고, $u^- > u^+$이면 $u^+ < k < u^-$에서 $F(k) \le F(u^-) + F'(u^-)(k - u^-) \le L(k)$이다. 뒤의 부등식은 $k - u^- < 0$이기 때문이다.

**(4).** $F$가 $I$에서 볼록하면 $I$에서 $F \le L$이다. $u^- > u^+$이면 올레이닉 조건이 성립한다. $u^- < u^+$이면 그 조건은 $I$에서 $F = L$이라는 것과 같고, $I$에서 일차 이하의 다항식인 $F$는 두 끝점에서 같은 값을 갖는 $L$과 같다. 순볼록이면 사이의 $k$에서 $F(k) < L(k)$이므로 뒤의 경우가 없다. 오목한 경우는 부등호를 모두 뒤집는다.

**(5).** $a = u^-$, $b = u^+$라 하면 왼쪽은
$$
\begin{aligned}
&\frac{(a + b)(b^2 - a^2)}{4} - \frac{b^3 - a^3}{3} \\
&= \frac{b - a}{12}\bigl(3(a + b)^2 \\
&\qquad - 4(a^2 + ab + b^2)\bigr) \\
&= -\frac{(b - a)^3}{12}
\end{aligned}
$$
이다. $\eta(s) = \frac{1}{2}s^2$이면 $q_\eta(s) = \frac{1}{2}s^3 - \frac{1}{6}s^3 = \frac{1}{3}s^3$이고, 약한 해에서는 RH (2), (3)에 의해 $u^- \ne u^+$인 곡선점에서 $\sigma = \frac{1}{2}(u^- + u^+)$이므로 $J_\eta = \frac{1}{12}(u^- - u^+)^3$이다. $u^- = u^+$이면 둘 다 $0$이다. (1)의 증명에서 본 것처럼 이 부등식이 모든 시험함수에서 성립하는 것은 정확히 모든 곡선점에서 $J_\eta \ge 0$, 곧 $u^- \ge u^+$일 때이고, $F$가 순볼록하므로 (4)와 (1)에 의해 이것은 $u$가 엔트로피 해라는 것과 같다.

**(6).** $Z$는 반직선 $x = 0$이고 $\sigma = 0$이다. $F(1) = F(-1) = 0$이므로 RH (2)에 의해 약한 해이고 $L = 0$이다. $F(s) = s^4 - \frac{5}{4}s^2 + \frac{1}{4}$이므로 $F'(s) = 4s^3 - \frac{5}{2}s$이고 $F'(\pm 1) = \pm\frac{3}{2}$이다. $u^- = 1 > -1 = u^+$인데 $k = 0$에서 $F(0) = \frac{1}{4} > L(0)$이므로 올레이닉 조건이 깨지고, (1)에 의해 엔트로피 해가 아니다.
:::

## 예시와 반례

:::example[초깃값이 계단일 때의 두 약한 해]
$F(s) = \frac{1}{2}s^2$이고 초깃값이 $x \le 0$에서 $0$, $x > 0$에서 $1$이라 합시다. [[nonuniqueness-of-weak-solutions|약한 해가 유일하지 않은 예]]에서 본 팽창 충격파는 $u^- = 0 < 1 = u^+$이므로 올레이닉 조건을 깨뜨립니다. 희박파는 두 반직선 $x = 0$, $x = t$에서 연속이라 도약이 없으므로 조건이 저절로 성립하고 엔트로피 해입니다.
:::

:::example[교통 흐름]
$F(\rho) = \rho(1 - \rho)$는 순오목합니다. 충격파가 허용되는 것은 $u^- < u^+$, 곧 앞쪽의 밀도가 더 높을 때입니다. 막힌 줄의 끝은 충격파로 남습니다. 신호가 파란불로 바뀐 뒤처럼 앞쪽이 비어 있으면 밀도의 계단은 유지되지 못하고 부채꼴로 풀립니다.
:::

:::counterexample[굽은 방향이 바뀌는 유량함수에서 내려가는 계단]
$F(s) = s^3$이고 $u^- = 1$, $u^+ = -1$이면 현은 $L(k) = k$입니다. $k = -\frac{1}{2}$에서 $F(k) = -\frac{1}{8} > -\frac{1}{2} = L(k)$이므로 올레이닉 조건이 깨집니다. 볼록한 유량함수에서 본 "왼쪽 값이 크면 된다"는 규칙을 이 유량함수에 쓸 수 없습니다. 오른쪽 끝에서는 $F'(-1) = 3 > 1 = \sigma$이므로 랙스 조건도 깨집니다.
:::

:::example[유량함수가 일차식이면 모든 도약이 허용된다]
$F(s) = cs$이면 모든 $k$에서 $F(k) = L(k)$이므로 어느 방향의 도약이든 올레이닉 조건이 성립합니다. 랙스 조건은 $c \ge c \ge c$라는 등식입니다. 수송방정식은 계단을 그대로 실어 나릅니다.
:::

## 확인 질문

:::check[$F(s) = s^3$이고 $u^- = 1$일 때 $-1 \le u^+ < 1$인 어떤 $u^+$까지 충격파 하나로 내려갈 수 있는가?]
현의 기울기는 $1 + u^+ + (u^+)^2$이고, $k$까지의 기울기는 $1 + k + k^2$입니다. (2)의 (나)는 $u^+ < k < 1$에서 $k + k^2 \ge u^+ + (u^+)^2$, 곧 $(k - u^+)(1 + k + u^+) \ge 0$이라는 것이므로 $1 + 2u^+ \ge 0$일 때만 됩니다. 답은 $-\frac{1}{2} \le u^+ < 1$입니다.
:::

:::check[랙스 조건이 등호로 성립하는 충격파는 특성곡선이 어떻게 놓이는가?]
$F'(u^+) = \sigma$이면 오른쪽의 특성곡선이 충격파와 나란합니다. 위의 질문에서 $u^+ = -\frac{1}{2}$이면 $F'(u^+) = \frac{3}{4}$이고 현의 기울기도 $1 - \frac{1}{2} + \frac{1}{4} = \frac{3}{4}$이므로 이런 경우입니다.
:::

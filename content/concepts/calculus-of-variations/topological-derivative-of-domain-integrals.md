---
title: 영역 적분의 위상미분
title_en: Topological Derivative of a Domain Integral
aliases: [넓이의 위상미분, 영역 적분과 구멍, topological derivative of a volume integral, topological derivative of the area]
kind: theorem
field: calculus-of-variations
msc: ["49Q12", "49Q10"]
level: undergrad
summary: "영역에 따르지 않는 함수의 적분은, 한 점에 작은 원판 구멍을 내면 거의 그 점의 함숫값에 구멍의 넓이를 곱한 만큼 줄어든다. 그래서 넓이로 나눈 위상미분은 함숫값에 음의 부호를 붙인 것이고, 넓이의 위상미분은 −1이다. 바깥에 작은 원판을 더하면 부호가 바뀐다."
requires: [topological-derivative, jordan-measurable-set, integral-over-a-jordan-measurable-set, interior-and-closure, open-ball, properties-of-integral-over-jordan-sets, area-of-a-disc, jordan-measurable-set-operations, circle-curve]
proof: full
sources:
  - ref: baumann-gangl-sturm-complete-topological-expansion
    loc: "4.1절의 식 (4.8)–(4.10) (p.14), 2절 Remark 2.1 (p.3)"
    checked: original
    note: "출처는 위상미분을 구하는 계산의 한 부분으로, 작은 집합 ω_ε 위의 매끄러운 함수의 적분을 |ω_ε|로 나눈 것을 ε의 거듭제곱으로 전개하고 그 첫 항이 중심의 함숫값임을 보인다. 이 항목은 ω가 원판일 때 그 첫 항을 다룬다. 출처는 테일러 전개를 쓰고, 여기서는 중심에서의 연속만 가정하여 적분의 어림으로 증명했다. Remark 2.1은 집합을 빼는 경우와 더하는 경우가 위상미분의 부호만 다르다고 적으며, (1)과 (3)의 차이가 그 간단한 예이다."
  - ref: gangl-multi-material-topology-optimization
    loc: "2.1절 Definition 2.1과 그 뒤 문단 (p.3)"
    checked: original
    note: "작은 집합을 빼는 위상미분 T^{1→2}와 더하는 위상미분 T^{2→1}을 나란히 정의한 곳이다. (1)과 (3)은 영역 적분에서 그 두 수를 구한 것이다."
  - ref: sturm-topological-sensitivities
    loc: "4.4절 Lemma 4.8 과 증명, 식 (4.27)–(4.28) (p.13)"
    checked: original
    note: "출처는 작은 집합 ω_ε 위의 연속함수의 적분을 |ω_ε|로 나눈 것이 변수를 바꾸면 중심의 함숫값으로 간다는 것을 증명의 한 부분으로 쓴다. 중심 가까이에서의 연속을 쓰는 점이 (1)의 증명과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
첫 계수와 위상미분은 [[topological-derivative|위상미분]]의 것이다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], 내부 $\operatorname{Int} S$는 [[interior-and-closure|내부와 폐포]], $C(z, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이다. 평면의 집합의 부피를 넓이라 부른다. $S \subseteq \mathbb{R}^2$는 조르당 가측이고 $z \in \mathbb{R}^2$이며, 크기 함수는 $s(\varepsilon) = \pi\varepsilon^2$이다.

1. (구멍) $z \in \operatorname{Int} S$이고 $\varepsilon_1$이 $C(z, \varepsilon_1) \subseteq S$인 양수라 하자. $F : S \to \mathbb{R}$가 $S$ 위에서 리만 적분가능하고 $z$에서 연속이라 하자. $0 < \varepsilon \le \varepsilon_1$이면 $S - C(z, \varepsilon)$은 조르당 가측이고
   $$
   \int_{S - C(z, \varepsilon)} F = \int_S F - \int_{C(z, \varepsilon)} F
   $$
   이며, 왼쪽의 $\int_S F$에서의 $s$에 대한 첫 계수는 $-F(z)$이다. $S$가 열린집합이 아니어도 이 첫 계수를 $J(S) = \int_S F$의 $z$에서의 위상미분이라 부르고 같은 기호로 쓴다. 곧
   $$
   \mathrm{D}^{\mathrm{top}}_{s}J(z) = -F(z)
   $$
   이다. 특히 넓이의 위상미분은 $-1$이다.
2. (오차) (1)에서 실수 $\omega$가 $C(z, \varepsilon)$의 모든 점 $x$에서 $|F(x) - F(z)| \le \omega$를 만족하면
   $$
   \begin{aligned}
   &\Bigl| \int_{S - C(z, \varepsilon)} F - \int_S F + \pi\varepsilon^2F(z) \Bigr| \\
   &\quad \le \pi\varepsilon^2\omega
   \end{aligned}
   $$
   이다. 특히 $C(z, \varepsilon_1)$의 모든 점에서 $|F(x) - F(z)| \le L\lVert x - z \rVert$인 실수 $L$이 있으면 왼쪽은 $L\pi\varepsilon^3$ 이하이다.
3. (원판을 더하기) $\varepsilon_1$이 $S \cap C(z, \varepsilon_1) = \emptyset$인 양수이고, $F : S \cup C(z, \varepsilon_1) \to \mathbb{R}$가 $S$ 위에서와 $C(z, \varepsilon_1)$ 위에서 리만 적분가능하며 $z$에서 연속이라 하자. $0 < \varepsilon \le \varepsilon_1$에서의 값이
   $$
   \int_{S \cup C(z, \varepsilon)} F
   $$
   인 함수의 $\int_S F$에서의 $s$에 대한 첫 계수는 $F(z)$이다.
:::

:::english
Let $S \subseteq \mathbb{R}^2$ be Jordan measurable, $z \in \mathbb{R}^2$ and $s(\varepsilon) = \pi\varepsilon^2$.

1. Let $z \in \operatorname{Int} S$ and $C(z, \varepsilon_1) \subseteq S$. Let $F : S \to \mathbb{R}$ be Riemann integrable on $S$ and continuous at $z$. For $0 < \varepsilon \le \varepsilon_1$ the set $S - C(z, \varepsilon)$ is Jordan measurable, $\int_{S - C(z, \varepsilon)} F = \int_S F - \int_{C(z, \varepsilon)} F$, and the first coefficient of the left side at $\int_S F$ is $-F(z)$. We call it the topological derivative of $J(S) = \int_S F$ at $z$ even when $S$ is not open, and write $\mathrm{D}^{\mathrm{top}}_{s}J(z) = -F(z)$. In particular the topological derivative of the area is $-1$.
2. If $|F(x) - F(z)| \le \omega$ for all $x \in C(z, \varepsilon)$, then $\bigl| \int_{S - C(z, \varepsilon)} F - \int_S F + \pi\varepsilon^2F(z) \bigr| \le \pi\varepsilon^2\omega$. If $|F(x) - F(z)| \le L\lVert x - z \rVert$ on $C(z, \varepsilon_1)$, the left side is at most $L\pi\varepsilon^3$.
3. Let $S \cap C(z, \varepsilon_1) = \emptyset$, and let $F$ be defined on $S \cup C(z, \varepsilon_1)$, Riemann integrable on $S$ and on $C(z, \varepsilon_1)$, and continuous at $z$. Then $\int_{S \cup C(z, \varepsilon)} F$ has first coefficient $F(z)$ at $\int_S F$ with respect to $s$.
:::

## 직관

구멍을 내면 적분에서 사라지는 것은 구멍 위의 적분입니다. 구멍이 작으면 그 위에서 $F$는 거의 $F(z)$이므로, 사라지는 양은 거의 $F(z)$에 넓이 $\pi\varepsilon^2$을 곱한 것입니다. 바깥의 빈 곳에 원판을 더하면 같은 양이 늘어납니다.

여기서 $F$는 구멍을 내도 바뀌지 않는 함수입니다. 구멍을 낸 영역에서 방정식을 다시 풀어 얻은 해를 적분하는 경우에는 적분할 함수도 $\varepsilon$에 따라 바뀌므로, 이 정리만으로 위상미분을 구할 수 없습니다. 아래 반례가 그런 경우입니다.

## 증명

:::idea
적분을 구멍 위의 것과 나머지로 나누고, 구멍 위에서 $F$와 상수 $F(z)$의 차를 연속으로 누릅니다.
:::

:::hint
$\int_{C(z, \varepsilon)} F - \pi\varepsilon^2F(z)$는 $F - F(z)$의 $C(z, \varepsilon)$ 위의 적분입니다.
:::

:::proof
"성질 ($n$)"은 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 번호이다. [[area-of-a-disc|원판의 넓이]]의 (1)에 의해 $C(z, \varepsilon)$은 조르당 가측이고 넓이는 $\pi\varepsilon^2$이다.

**원판 위의 어림.** $F$가 $C(z, \varepsilon)$ 위에서 리만 적분가능하고 그 위에서 $|F - F(z)| \le \omega$라 하자. 상수함수의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 상수에 넓이를 곱한 것이므로, 성질 (1)과 (2)에 의해
$$
\begin{aligned}
&\Bigl| \int_{C(z, \varepsilon)} F - \pi\varepsilon^2F(z) \Bigr| \\
&\quad = \Bigl| \int_{C(z, \varepsilon)} (F - F(z)) \Bigr| \\
&\quad \le \pi\varepsilon^2\omega \qquad (\ast)
\end{aligned}
$$
이다. $F$가 $z$에서 연속이면, 모든 양수 $\eta$에 대하여 양수 $\delta$가 있어 $\varepsilon < \delta$일 때 $C(z, \varepsilon)$ 위에서 $|F - F(z)| \le \eta$이다. 그러면 $(\ast)$에 의해 $\bigl|(\pi\varepsilon^2)^{-1}\int_{C(z, \varepsilon)} F - F(z)\bigr| \le \eta$이다. 곧
$$
\lim_{\varepsilon \to 0^+} \frac{1}{\pi\varepsilon^2}\int_{C(z, \varepsilon)} F = F(z) \qquad (\ast\ast)
$$
이다.

**1의 증명.** $S_\varepsilon = S - C(z, \varepsilon)$은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측이다. $F$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (6)에 의해 $S_\varepsilon$과 $C(z, \varepsilon)$ 위에서 리만 적분가능하다. 두 집합은 만나지 않고 합집합은 $S$이므로 성질 (4)에 의해 $\int_S F = \int_{S_\varepsilon} F + \int_{C(z, \varepsilon)} F$이다. 따라서
$$
\begin{aligned}
&\frac{1}{\pi\varepsilon^2}\Bigl( \int_{S_\varepsilon} F - \int_S F \Bigr) \\
&\quad = -\frac{1}{\pi\varepsilon^2}\int_{C(z, \varepsilon)} F
\end{aligned}
$$
이고 $(\ast\ast)$에 의해 오른쪽은 $-F(z)$로 수렴한다. $F$가 값이 $1$인 상수함수이면 $\int_S F = \operatorname{vol}(S)$이므로 넓이의 위상미분은 $-1$이다.

**2의 증명.** (1)의 식에 의해 왼쪽은 $\bigl| \pi\varepsilon^2F(z) - \int_{C(z, \varepsilon)} F \bigr|$이므로 $(\ast)$이다. 둘째 문장의 가정에서는 $C(z, \varepsilon)$ 위에서 $|F - F(z)| \le L\varepsilon$이므로 $\omega = L\varepsilon$으로 둔다.

**3의 증명.** $F$는 $C(z, \varepsilon) \subseteq C(z, \varepsilon_1)$ 위에서도 리만 적분가능하다. $S \cap C(z, \varepsilon) = \emptyset$이므로 성질 (4)에 의해 $\int_{S \cup C(z, \varepsilon)} F - \int_S F = \int_{C(z, \varepsilon)} F$이다. $\pi\varepsilon^2$으로 나누고 $(\ast\ast)$를 쓴다.
:::

## 예시와 반례

:::example[x₁의 제곱의 적분]
$S = C((0, 0), 2)$이고 $F(x) = x_1^2$이라 합시다. $z = (a, 0)$이고 $0 \le a < 2$이면 위상미분은 $-a^2$입니다. 이 경우에는 구멍 위의 적분을 그대로 구할 수 있습니다. $x = z + y$로 쓰면 $x_1^2 = a^2 + 2ay_1 + y_1^2$이고, 원판에서 $y_1$의 적분은 $0$, $y_1^2$의 적분은 $\pi\varepsilon^4/4$이므로
$$
\int_{C(z, \varepsilon)} F = \pi\varepsilon^2a^2 + \frac{\pi\varepsilon^4}{4}
$$
입니다. $a = 0$이면 위상미분은 $0$이지만 구멍을 낸 적분은 $\pi\varepsilon^4/4$만큼 줄어듭니다.
:::

:::example[구멍의 둘레에는 다른 크기 함수가 필요하다]
반지름이 $\varepsilon$인 원의 길이는 [[circle-curve|원 곡선]]의 (2)에 의해 $2\pi\varepsilon$입니다. 구멍을 낼 때 이 길이만큼 늘어나는 양 $j(\varepsilon) = j_0 + 2\pi\varepsilon$의 $\varepsilon$에 대한 첫 계수는 $2\pi$입니다. $\pi\varepsilon^2$으로 나누면 $2/\varepsilon$이 되어 $\infty$로 발산합니다. 넓이는 $\pi\varepsilon^2$으로, 둘레는 $\varepsilon$으로 재야 $0$이 아닌 수를 얻습니다.
:::

:::counterexample[적분할 함수가 구멍과 함께 바뀌는 경우]
$S = C((0, 0), 1)$, $z = (0, 0)$이고 $F_\varepsilon$이 값이 $1 + \varepsilon^2$인 상수함수라 합시다. 구멍이 없을 때의 함수는 값이 $1$인 $F$입니다. 구멍을 낸 뒤의 값은
$$
\begin{aligned}
\int_{S - C(z, \varepsilon)} F_\varepsilon &= \pi(1 - \varepsilon^2)(1 + \varepsilon^2) \\
&= \pi - \pi\varepsilon^4
\end{aligned}
$$
이므로 $\pi\varepsilon^2$에 대한 첫 계수는 $0$이고, $-F(z) = -1$이 아닙니다. 구멍 밖에서 함수가 늘어난 양이 구멍에서 사라진 양과 같은 크기여서 서로 지웁니다.
:::

## 확인 질문

:::check[F가 z에서 연속이 아니면 −F(z)가 위상미분이라는 결론이 달라질 수 있는가?]
그렇습니다. $F$가 $z$에서만 $1$이고 다른 점에서 $0$이면 $F$의 적분은 늘 $0$이므로 위상미분은 $0$입니다. 그러나 $-F(z) = -1$입니다.
:::

:::check[S에서 원판을 빼는 것과 S 밖에 원판을 더하는 것의 위상미분을 더하면 늘 0인가?]
그렇지 않습니다. 두 수는 서로 다른 점에서 구합니다. $S$ 안의 점 $z$에서는 $-F(z)$이고 밖의 점 $w$에서는 $F(w)$이므로, 합은 $F(w) - F(z)$입니다. 넓이처럼 $F$가 상수이면 $0$입니다.
:::

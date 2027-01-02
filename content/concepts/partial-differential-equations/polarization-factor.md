---
title: 분극 인수
title_en: The Polarization Factor of a Disc
aliases: [분극 계수, 원판의 분극 인수, 분극 텐서, polarization factor, polarization tensor, polarization matrix]
kind: corollary
field: partial-differential-equations
msc: ["35J25", "35B40", "26A06"]
level: undergrad
summary: "전도율이 다른 원판의 위상미분에서 기울기의 내적에 곱해지는 수 2(1−k)/(1+k)의 성질을 모은다. 이 수는 k가 커질수록 작아지고 2와 −2 사이에 머문다. 전도율에 대한 일차 어림의 계수 1−k보다 작지 않고, 구간에서의 계수 (1−k)/k보다 크지 않다."
requires: [topological-expansion-for-an-inclusion, conductivity-inclusion-problem, derivative-with-respect-to-conductivity, inclusion-in-an-interval, annulus-with-linear-data, topological-derivative, one-sided-limit, limit-at-infinity, derivative-rules]
proof: full
sources:
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "6절, Proposition 8 (p.41), 1절 (p.2)"
    checked: original
    note: "Proposition 8 은 타원의 분극 행렬이고 마지막 식이 원판의 경우이다. 스칼라 전도율 1 과 k 를 넣으면 그 행렬은 단위행렬의 2|ω|(k − 1)/(k + 1) 배이므로, 이 항목의 인수는 그것을 넓이로 나누고 부호를 바꾼 것이다. 출처는 증명을 다른 책으로 넘긴다. p.2 에는 안쪽 재료의 계수가 0 으로 가면 노이만 조건을 준 구멍의 위상미분을 얻는다고 적혀 있고, 이것이 k → 0 에서 인수가 2 로 가는 것에 해당한다."
  - ref: ammari-kang-voltage-potential-expansions
    loc: "3절, 분극 텐서의 정의와 식 (3.1) (p.11), 1절 (pp.3–4)"
    checked: original
    note: "일반의 물체의 분극 텐서를 정의한다. 전도율이 0 이거나 무한대인 물체에도 전개가 성립한다고 p.3 과 p.4 에 적혀 있다. 이 항목은 k → 0 과 k → ∞ 에서 인수의 극한만 다룬다."
  - ref: sturm-topological-sensitivities
    loc: "4.6절, Remark 4.23 (p.20)"
    checked: original
    note: "두 재료가 등방이고 물체가 원이나 타원이면 분극 행렬을 식으로 구할 수 있다고 적고 다른 문헌을 가리킨 곳이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k > 0$에서
$$
\mu(k) = \frac{2(1 - k)}{1 + k}
$$
로 정한 실수를 전도율이 $1$인 판 속에 놓인 전도율이 $k$인 원판의 **분극 인수**(polarization factor)라 한다. [[topological-expansion-for-an-inclusion|전도율이 다른 원판의 점근 전개]]의 가정에서, 그 정리의 (2)에 의해 위상미분은
$$
\begin{aligned}
&\mathrm{D}^{\mathrm{top}}_{s}J(z) \\
&\quad = \mu(k)\langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle
\end{aligned}
$$
이다($s(\varepsilon) = \pi\varepsilon^2$).

1. (범위와 대칭) $\mu(1) = 0$이고, $k < k'$이면 $\mu(k) > \mu(k')$이다. 모든 $k > 0$에서 $-2 < \mu(k) < 2$이고 $\mu(\frac{1}{k}) = -\mu(k)$이다. 또 $\lim_{k \to 0^+} \mu(k) = 2$이고 $\lim_{k \to \infty} \mu(k) = -2$이다.
2. (일차 어림과 구간의 계수) 모든 $k > 0$에서
   $$
   \begin{aligned}
   \mu(k) - (1 - k) &= \frac{(1 - k)^2}{1 + k}, \\
   \frac{1 - k}{k} - \mu(k) &= \frac{(1 - k)^2}{k(1 + k)}
   \end{aligned}
   $$
   이다. 따라서 $k \ne 1$이면
   $$
   1 - k < \mu(k) < \frac{1 - k}{k}
   $$
   이다. 세 식은 $k = 1$에서 모두 $0$이고 $k = 1$에서의 미분계수가 모두 $-1$이다.
3. (컴플라이언스의 부호) 점근 전개의 가정에서 $h = f$이고 $\operatorname{grad} u(z) \ne 0$이라 하자. $k < 1$이면 충분히 작은 모든 $\varepsilon > 0$에서 $\langle f, u_\varepsilon \rangle > \langle f, u \rangle$이고, $k > 1$이면 충분히 작은 모든 $\varepsilon > 0$에서 $\langle f, u_\varepsilon \rangle < \langle f, u \rangle$이다.
4. (구멍 난 원판과의 비교) [[annulus-with-linear-data|일차함수를 경계값으로 준 구멍 난 원판]]의 (4)의 첫 계수는 $-\mu(k)$이다. 이 수는 $k \to 0^+$일 때 같은 항목의 (2)의 노이만 구멍의 첫 계수 $-2$로, $k \to \infty$일 때 (3)의 디리클레 구멍의 첫 계수 $2$로 수렴한다.
:::

:::english
For $k > 0$ the real number
$$
\mu(k) = \frac{2(1 - k)}{1 + k}
$$
is called the **polarization factor** of a disc of conductivity $k$ placed in a plate of conductivity $1$. Under the assumptions of the entry on the asymptotic expansion for a disc of different conductivity, by (2) of that theorem the topological derivative is
$$
\begin{aligned}
&\mathrm{D}^{\mathrm{top}}_{s}J(z) \\
&\quad = \mu(k)\langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle
\end{aligned}
$$
(with $s(\varepsilon) = \pi\varepsilon^2$).

1. (Range and symmetry) $\mu(1) = 0$, and $k < k'$ implies $\mu(k) > \mu(k')$. For all $k > 0$ we have $-2 < \mu(k) < 2$ and $\mu(\frac{1}{k}) = -\mu(k)$. Moreover $\lim_{k \to 0^+} \mu(k) = 2$ and $\lim_{k \to \infty} \mu(k) = -2$.
2. (The first-order guess and the coefficient on an interval) For all $k > 0$
   $$
   \begin{aligned}
   \mu(k) - (1 - k) &= \frac{(1 - k)^2}{1 + k}, \\
   \frac{1 - k}{k} - \mu(k) &= \frac{(1 - k)^2}{k(1 + k)}.
   \end{aligned}
   $$
   Hence if $k \ne 1$, then
   $$
   1 - k < \mu(k) < \frac{1 - k}{k}.
   $$
   All three expressions are $0$ at $k = 1$, and all three have derivative $-1$ at $k = 1$.
3. (Sign for the compliance) Under the assumptions of the asymptotic expansion let $h = f$ and $\operatorname{grad} u(z) \ne 0$. If $k < 1$, then $\langle f, u_\varepsilon \rangle > \langle f, u \rangle$ for all sufficiently small $\varepsilon > 0$, and if $k > 1$, then $\langle f, u_\varepsilon \rangle < \langle f, u \rangle$ for all sufficiently small $\varepsilon > 0$.
4. (Comparison with the disc with a hole) The first coefficient in (4) of the entry on a disc with a hole and linear boundary data is $-\mu(k)$. As $k \to 0^+$ this number converges to $-2$, the first coefficient of the Neumann hole in (2) of the same entry, and as $k \to \infty$ it converges to $2$, the first coefficient of the Dirichlet hole in (3).
:::

## 직관

원판의 전도율을 아무리 낮추거나 높여도 분극 인수는 $2$와 $-2$ 사이에 머뭅니다. 평면에서는 흐름이 원판을 돌아갈 수 있고, 원판으로 모여드는 흐름의 양에도 한도가 있기 때문입니다. 구간에서는 돌아갈 길이 없어서, 전도율을 $0$에 가깝게 하면 계수 $\frac{1 - k}{k}$가 한없이 커집니다.

일차 어림의 계수 $1 - k$는 전도율을 바꾸어도 기울기가 그대로라고 여긴 값입니다. $k$가 $1$에 가까우면 세 계수가 거의 같아서 어느 것을 써도 큰 차이가 없습니다. $k$가 커지면 $1 - k$는 한없이 작아지지만 분극 인수는 $-2$보다 작아지지 않습니다.

## 증명

:::idea
$\mu(k) = -2 + \frac{4}{1 + k}$로 고쳐 쓰면 (1)이 보인다. (2)는 통분이다.
:::

:::hint
(3)에서는 값의 차를 $s(\varepsilon)$으로 나눈 몫이 $0$이 아닌 수로 수렴한다는 것을 쓴다.
:::

:::proof
**(1).** $2(1 - k) = -2(1 + k) + 4$이므로
$$
\mu(k) = -2 + \frac{4}{1 + k}
$$
이다. $k > 0$에서 $0 < \frac{4}{1 + k} < 4$이고 이 값은 $k$가 커지면 작아진다. 그러므로 부등식들이 성립하고, $k \to 0^+$일 때 $\frac{4}{1 + k}$는 $4$로, $k \to \infty$일 때 $0$으로 수렴하므로([[one-sided-limit|한쪽 극한]], [[limit-at-infinity|무한대에서의 극한]]) 극한의 식이 성립한다. $\mu(\frac{1}{k})$의 분자와 분모에 $k$를 곱하면 $\frac{2(k - 1)}{k + 1} = -\mu(k)$이다.

**(2).**
$$
\begin{aligned}
&\mu(k) - (1 - k) \\
&\quad = (1 - k)\cdot\frac{2 - (1 + k)}{1 + k} \\
&\quad = \frac{(1 - k)^2}{1 + k}, \\
&\frac{1 - k}{k} - \mu(k) \\
&\quad = (1 - k)\cdot\frac{(1 + k) - 2k}{k(1 + k)} \\
&\quad = \frac{(1 - k)^2}{k(1 + k)}
\end{aligned}
$$
이다. $k \ne 1$이면 두 값은 양수이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]에 의해 $1 - k$의 미분계수는 $-1$, $\mu$의 미분계수는 $-\frac{4}{(1 + k)^2}$, $\frac{1 - k}{k} = \frac{1}{k} - 1$의 미분계수는 $-\frac{1}{k^2}$이고, $k = 1$에서 모두 $-1$이다.

**(3).** $\varepsilon$에서의 값이 $\langle f, u_\varepsilon \rangle$인 함수의 $\langle f, u \rangle$에서의 $s$에 대한 첫 계수는 점근 전개의 (3)에 의해 $\mu(k)\lVert \operatorname{grad} u(z) \rVert^2$이다. (1)에 의해 이것은 $k < 1$이면 양수, $k > 1$이면 음수이다. [[topological-derivative|위상미분]]의 첫 계수의 정의에 의해 $\langle f, u_\varepsilon \rangle - \langle f, u \rangle$를 $s(\varepsilon)$으로 나눈 몫은 이 수로 수렴하므로, $\varepsilon$이 충분히 작으면 몫의 부호는 이 수의 부호와 같다. $s(\varepsilon) > 0$이므로 차의 부호도 그렇다.

**(4).** 그 항목의 (4)의 첫 계수는 $-\frac{2(1 - k)}{1 + k} = -\mu(k)$이다. (1)의 극한을 쓴다.
:::

## 예시와 반례

:::example[세 계수의 값]
세 계수는 차례로 [[derivative-with-respect-to-conductivity|전도율에 대한 미분]]의 (5), 분극 인수, [[inclusion-in-an-interval|구간의 작은 부분의 전도율]]의 (3)에 나오는 것입니다.

| $k$ | $1 - k$ | $\mu(k)$ | $\frac{1 - k}{k}$ |
|---|---|---|---|
| $0.01$ | $0.99$ | $1.9604$ | $99$ |
| $0.5$ | $0.5$ | $0.6667$ | $1$ |
| $0.9$ | $0.1$ | $0.1053$ | $0.1111$ |
| $1$ | $0$ | $0$ | $0$ |
| $2$ | $-1$ | $-0.6667$ | $-0.5$ |
| $100$ | $-99$ | $-1.9604$ | $-0.99$ |
:::

:::counterexample[$k$를 먼저 $0$으로 보내기]
(1)의 극한은 $\varepsilon$을 먼저 $0$으로 보내 얻은 수에서 $k$를 $0$으로 보낸 것입니다. 순서를 바꾸면 다른 일이 생길 수 있습니다. 단위원판에서 $f = h = J_\Omega1$이고 $z = 0$이면 [[conductivity-inclusion-problem|전도율이 다른 원판의 문제]]의 예의 식에 의해 $J(u_\varepsilon) - J(u) = \frac{\pi(1 - k)}{8k}\varepsilon^4$입니다. 모든 $k$에서 위상미분은 $0$이지만, $\varepsilon$을 고정하고 $k$를 $0$으로 보내면 이 차는 끝없이 커집니다. 원판 위에도 하중이 있어서, 전도율이 낮으면 그 열이 빠져나가지 못하고 쌓이기 때문입니다.
:::

:::remark[구멍의 위상미분과 견줄 때]
전도율이 $0$에 가까운 원판과 도려낸 구멍은 같은 문제가 아닙니다. 여기서는 $\Omega$를 그대로 두고 하중과 재는 범함수를 원판 위에도 두지만, 구멍을 내면 그 자리의 하중과 범함수도 없어집니다. (4)의 예에는 하중이 없고, 거기서는 첫 계수의 극한이 노이만 구멍의 것과 같습니다.
:::

## 확인 질문

:::check[$k = 3$인 원판과 $k = \frac{1}{3}$인 원판을 같은 자리에 놓을 때 위상미분은 어떤 관계인가?]
$\mu(3) = -1$, $\mu(\frac{1}{3}) = 1$이므로 부호만 반대입니다. 위상미분만 그렇고, 실제 변화 $J(u_\varepsilon) - J(u)$가 정확히 부호만 반대라는 뜻은 아닙니다.
:::

:::check[(3)에서 $\operatorname{grad} u(z) = 0$이면 무엇을 말할 수 있는가?]
위상미분은 $0$이므로 그것으로는 비교할 수 없습니다. 전도율이 다른 원판의 문제의 (4)에 의해 등호를 포함한 부등식은 여전히 성립합니다.
:::

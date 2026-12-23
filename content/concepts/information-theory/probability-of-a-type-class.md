---
title: 유형류의 확률
title_en: The Probability of a Type Class
aliases: [유형류의 확률 어림, probability of a type class]
kind: theorem
field: information-theory
msc: ["94A15", "60F10"]
level: undergrad
summary: 글자를 분포 q 에서 독립으로 뽑은 길이 n 인 열의 유형이 t 일 확률은, q 에 대한 t 의 상대 엔트로피의 n 배에 음의 부호를 붙여 지수로 올린 수를 넘지 않고, 그 수를 n + 1 의 거듭제곱(지수는 글자의 개수)으로 나눈 것보다 작지 않다. t 가 q 로 지배되지 않으면 그 확률은 0 이다.
requires: [set, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, discrete-probability-space, entropy-of-a-finite-distribution, relative-entropy, self-information-and-aep, type-of-a-string, size-of-a-type-class]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "3절 (3.13), (3.18) (p.33), (3.18) 뒤의 논의 (p.34), (3.31), (3.32), Exercise 3.7 (p.35), 5절 Theorem 5.1 의 증명의 (5.17), (5.20) (p.44), (5.25) (p.45)"
    checked: original
    note: "(2)의 첫 식은 (3.31), 둘째 식은 (3.32)와 (5.17)이고 (3)은 (5.20)과 (5.25)이다. 출처는 p 가 q 로 지배되지 않으면 상대 엔트로피를 ∞ 로 두므로 두 경우를 한 식으로 적는다. 이 항목은 그 경우를 (1)로 따로 적는다. 출처는 (3.31)의 증명을 Exercise 3.7 로 남긴다. q 가 균등 분포인 경우의 둘째 식을 출처는 (3.18)에 어림으로 적고, p.34 에서 균등 분포로 뽑은 열의 확률이 유형과 상관없이 모두 같다고 적는다. 첫째 확인 질문이 뒤의 사실이다. 예시 '분포가 유형과 같은 경우'와 같은 상황을 출처는 p.33 에서 유형류의 확률이 '≈ 1' 이라고 적으며, 이 예시는 길이 10 에서의 값을 계산한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$-유형, 유형류 $\operatorname{Tc}_n(t)$, 확률 $P_q^n$은 [[type-of-a-string|기호열의 유형과 유형류]]의 것이다. 엔트로피 $\operatorname{H}(t)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, "지배된다"와 $\operatorname{D}(t \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이며, $q^n$은 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 것이다. $\ln$과 $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]이다. $A$는 공집합이 아닌 유한집합이고 $n$은 자연수이며, $q \in \operatorname{PM}(A)$이고 $t$는 $n$-유형이다.

1. (양수인 경우) $P_q^n(\operatorname{Tc}_n(t)) > 0$인 것은 정확히 $t$가 $q$로 지배될 때이다. $t$가 $q$로 지배되지 않으면 모든 $x \in \operatorname{Tc}_n(t)$에서 $q^n(x) = 0$이다.
2. (정확한 식) $t$가 $q$로 지배되면 모든 $x \in \operatorname{Tc}_n(t)$에서
   $$
   \begin{aligned}
   &q^n(x) \\
   &= \exp\bigl(-n(\operatorname{H}(t) + \operatorname{D}(t \,\|\, q))\bigr)
   \end{aligned}
   $$
   이고, 따라서
   $$
   \begin{aligned}
   &P_q^n(\operatorname{Tc}_n(t)) = |\operatorname{Tc}_n(t)| \\
   &\quad \cdot \exp\bigl(-n(\operatorname{H}(t) + \operatorname{D}(t \,\|\, q))\bigr)
   \end{aligned}
   $$
   이다.
3. (어림) $t$가 $q$로 지배되면
   $$
   \begin{aligned}
   &\frac{\exp(-n\operatorname{D}(t \,\|\, q))}{(n + 1)^{|A|}} \\
   &\quad \le P_q^n(\operatorname{Tc}_n(t)) \\
   &\quad \le \exp(-n\operatorname{D}(t \,\|\, q))
   \end{aligned}
   $$
   이다.
4. (로그의 꼴) $t$가 $q$로 지배되면
   $$
   \begin{aligned}
   0 &\le -\frac{1}{n}\ln P_q^n(\operatorname{Tc}_n(t)) - \operatorname{D}(t \,\|\, q) \\
   &\le \frac{|A| \ln(n + 1)}{n}
   \end{aligned}
   $$
   이다.
:::

:::english
$n$-types, type classes $\operatorname{Tc}_n(t)$ and the probability $P_q^n$ are as in the entry on types and type classes. The entropy $\operatorname{H}(t)$, "dominated", the relative entropy $\operatorname{D}(t \,\|\, q)$ and the function $q^n$ are as in their entries, and $\ln$ and $\exp$ are the natural logarithm and the exponential function. $A$ is a nonempty finite set, $n$ is a natural number, $q \in \operatorname{PM}(A)$, and $t$ is an $n$-type.

1. (Positivity) $P_q^n(\operatorname{Tc}_n(t)) > 0$ exactly when $t$ is dominated by $q$. If $t$ is not dominated by $q$, then $q^n(x) = 0$ for all $x \in \operatorname{Tc}_n(t)$.
2. (Exact formula) If $t$ is dominated by $q$, then for all $x \in \operatorname{Tc}_n(t)$
   $$
   \begin{aligned}
   &q^n(x) \\
   &= \exp\bigl(-n(\operatorname{H}(t) + \operatorname{D}(t \,\|\, q))\bigr),
   \end{aligned}
   $$
   and hence
   $$
   \begin{aligned}
   &P_q^n(\operatorname{Tc}_n(t)) = |\operatorname{Tc}_n(t)| \\
   &\quad \cdot \exp\bigl(-n(\operatorname{H}(t) + \operatorname{D}(t \,\|\, q))\bigr).
   \end{aligned}
   $$
3. (Estimate) If $t$ is dominated by $q$, then
   $$
   \begin{aligned}
   &\frac{\exp(-n\operatorname{D}(t \,\|\, q))}{(n + 1)^{|A|}} \\
   &\quad \le P_q^n(\operatorname{Tc}_n(t)) \\
   &\quad \le \exp(-n\operatorname{D}(t \,\|\, q)).
   \end{aligned}
   $$
4. (Logarithmic form) If $t$ is dominated by $q$, then
   $$
   \begin{aligned}
   0 &\le -\frac{1}{n}\ln P_q^n(\operatorname{Tc}_n(t)) - \operatorname{D}(t \,\|\, q) \\
   &\le \frac{|A| \ln(n + 1)}{n}.
   \end{aligned}
   $$
:::

## 직관

공평하다고 믿는 주사위를 $600$번 던졌더니 $6$이 $150$번 나왔다고 합시다. 그런 결과가 나올 확률은 얼마나 작을까요? 결과의 비율이 유형 $t$이고 믿는 분포가 $q$입니다. (3)은 그 확률이 대략 $\exp(-n\operatorname{D}(t \,\|\, q))$라고 답합니다. 상대 엔트로피는 $q$에서 $t$처럼 보이는 결과가 얼마나 드문지를 던지는 횟수 하나마다 재는 수입니다.

식이 이렇게 간단한 것은 두 수가 지워지기 때문입니다. 유형이 $t$인 열은 $\exp(n\operatorname{H}(t))$개쯤 있고, 하나하나의 확률은 $\exp(-n(\operatorname{H}(t) + \operatorname{D}(t \,\|\, q)))$입니다. 곱하면 엔트로피가 사라지고 상대 엔트로피만 남습니다.

$t = q$이면 상대 엔트로피가 $0$이므로 (3)은 확률이 $1/(n + 1)^{|A|}$ 이상이라는 말이 됩니다. $t$가 $q$와 다르고 $q$로 지배되면, 같은 $t$를 유형으로 갖는 길이 $n$을 키울 때 확률은 지수로 작아집니다.

## 증명

:::idea
기호열의 확률은 유형으로 정해지므로 식을 엔트로피와 상대 엔트로피로 고쳐 쓰고, 유형류의 크기의 어림을 곱한다.
:::

:::hint
$\sum t(a) \ln q(a)$를 $\operatorname{H}(t)$와 $\operatorname{D}(t \,\|\, q)$로 나타내 보자.
:::

:::proof
**(1)의 증명.** $x \in \operatorname{Tc}_n(t)$이면 $t_x = t$이다. [[type-of-a-string|기호열의 유형과 유형류]]의 (6)의 (i)에 의해 $q^n(x) > 0$인 것은 정확히 $t$가 $q$로 지배될 때이다. 같은 항목의 (3)의 (i)에 의해 유형류는 공집합이 아니므로, [[discrete-probability-space|이산 확률공간]]의 (2)에 의해 주장이 나온다.

**(2)의 증명.** 같은 항목의 (6)의 (ii)와 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{a \in \operatorname{supp} t} t(a) \ln q(a) \\
&\quad = -\operatorname{H}(t) - \operatorname{D}(t \,\|\, q)
\end{aligned}
$$
이고 첫 식이 나온다. 유형류 위에서 $q^n$의 값이 일정하므로 이산 확률공간의 (3)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 둘째 식이 나온다.

**(3)의 증명.** [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 (2)의 둘째 식은
$$
\begin{aligned}
&|\operatorname{Tc}_n(t)| \exp(-n\operatorname{H}(t)) \\
&\quad \cdot \exp(-n\operatorname{D}(t \,\|\, q))
\end{aligned}
$$
이다. [[size-of-a-type-class|유형류의 크기]]의 (3)에 의해 앞의 두 인자의 곱은 $1/(n + 1)^{|A|}$ 이상 $1$ 이하이다.

**(4)의 증명.** (3)의 수는 모두 양수이므로 $\ln$을 씌우면 [[laws-of-logarithm|로그의 성질]]의 (2), (3)에 의해
$$
\begin{aligned}
&-n\operatorname{D}(t \,\|\, q) - |A| \ln(n + 1) \\
&\quad \le \ln P_q^n(\operatorname{Tc}_n(t)) \\
&\quad \le -n\operatorname{D}(t \,\|\, q)
\end{aligned}
$$
이다. $-n$으로 나누고 옮기면 된다.
:::

## 예시와 반례

:::example[공평한 동전을 열 번 던져 앞면이 여덟 번 나온 경우]
$A = \{0, 1\}$, $q = (1/2, 1/2)$, $n = 10$이고 $t(1) = 4/5$라 합시다. 유형류의 확률은 $45/1024 \approx 0.0439$입니다. 상대 엔트로피는
$$
\begin{aligned}
\operatorname{D}(t \,\|\, q) &= \tfrac{4}{5}\ln\tfrac{8}{5} + \tfrac{1}{5}\ln\tfrac{2}{5} \\
&\approx 0.1927
\end{aligned}
$$
이므로 (3)의 위의 어림은 약 $0.1455$, 아래의 어림은 그것을 $121$로 나눈 약 $0.0012$입니다.
:::

:::example[분포가 유형과 같은 경우]
$q$가 $n$-유형이고 $t = q$이면 $\operatorname{D}(t \,\|\, q) = 0$입니다. $q = (1/2, 1/2)$, $n = 10$이면 유형류의 확률은 $252/1024 \approx 0.2461$이고, (3)의 두 어림은 $1/121$과 $1$입니다.
:::

:::counterexample[유형이 분포로 지배되지 않는 경우]
$A = \{a, b\}$, $q(a) = 1$, $q(b) = 0$이라 합시다. $n = 2$, $t = (1/2, 1/2)$이면 유형류는 $\{(a, b), (b, a)\}$이고 확률은 $0$입니다. $\operatorname{D}(t \,\|\, q)$가 정해지지 않으므로 (3)의 식은 쓸 수 없고, (1)이 답을 줍니다.
:::

## 확인 질문

:::check[$q$가 $A$ 위의 균등 분포이면 (2)의 첫 식은 무엇이 되는가?]
[[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (3)에 의해 $\operatorname{H}(t) + \operatorname{D}(t \,\|\, q) = \ln |A|$이므로 $q^n(x) = \exp(-n\ln|A|) = 1/|A|^n$입니다. 유형과 상관없이 모든 열의 확률이 같습니다.
:::

:::check[$\operatorname{D}(q \,\|\, t)$로 바꾸어 어림해도 되는가?]
안 됩니다. 분포 $q$에서 뽑은 열의 유형이 $t$일 확률을 재는 것은 $\operatorname{D}(t \,\|\, q)$입니다. $q = (1/2, 1/2)$, $t(1) = 1$이면 $P_q^n(\operatorname{Tc}_n(t)) = 1/2^n = \exp(-n\operatorname{D}(t \,\|\, q))$이지만 $\operatorname{D}(q \,\|\, t)$는 정해지지도 않습니다.
:::

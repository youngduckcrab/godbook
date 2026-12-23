---
title: 고정 길이 원천 부호화의 역
title_en: Converse of the Fixed-Length Source Coding Theorem
aliases: [원천 부호화의 역, 원천 부호화 정리의 역, converse of the source coding theorem]
kind: theorem
proof: full
field: information-theory
msc: ["94A29", "94A15"]
level: undergrad
summary: 유한집합 E 의 원소의 개수가 exp(nR) 이하이고 R 가 엔트로피보다 작으면, n 이 커질 때 어떤 고정 길이 부호화도 맞게 되찾을 확률이 0 으로 간다. 오류 확률을 λ 이하로 하는 데 필요한 원소의 개수가 확률이 1 − λ 이상인 집합의 가장 작은 크기와 같다는 것과, 글자마다 필요한 자릿수의 극한이 H/ln d 라는 것을 함께 얻는다.
requires: [finite-set, number-of-elements-is-unique, number-of-functions, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, limit-is-unique, limit-of-sum-and-product, basic-limits, squeeze-lemma, properties-of-probability, entropy-of-a-finite-distribution, bounds-of-entropy, kraft-mcmillan-inequality, self-information-and-aep, smallest-high-probability-sets, fixed-length-source-coding-theorem]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Theorem 4.7 의 둘째 경우와 (4.36), (4.38), Exercise 4.8 (p.41)"
    checked: original
    note: "출처는 비트열의 길이가 S₂(p^N)보다 작을 때 오류 확률을 δ 이하로 하는 부호화가 유한 개의 N 을 빼면 없다고 진술하고(Theorem 4.7 의 둘째 경우), 오류 확률이 1 로 간다는 (4.36)도 적는다. 둘째 경우의 증명은 전형 집합의 개수의 아래쪽 어림 (4.38)을 쓰라는 연습문제 4.8 로 남긴다. 이 항목은 개수의 아래쪽 어림 대신 전형 집합의 열마다의 확률의 위쪽 어림을 쓰며, 전송률 R < H(p) 를 고정하고 진술했다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/source_coding_fl_converse.v:63–67 (lambda, delta, SrcConverseBound), 116–141 (no_failure, no_failure_sup), 145–217 (step1–step5), 261–270 (source_coding_converse)"
    checked: original
    note: "증명의 얼개가 같다. 출처는 맞게 되찾은 열의 집합의 개수가 비트열의 개수 이하라는 것(118줄), 그 집합의 확률을 전형 집합의 밖과 안으로 나누는 것(161–204줄)을 거쳐, 비율이 0 보다 크고 엔트로피보다 작으며 길이가 문턱 이상이면 오류 확률이 ε 이상이라고 결론짓는다(261–266줄). ε 은 0 과 1 사이의 아무 수이다. 이 항목의 (3)이 그 꼴이고, 문턱을 정하는 식은 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, $A^n$과 정보량의 분산 $v = \operatorname{Var}(\iota_p)$는 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 것이다. 고정 길이 부호화 $(f, g)$, "글자 $k$개로 적는다", 되찾기 오류 확률 $\operatorname{Fail}_p(f, g)$는 [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 것이고, $\operatorname{sz}_n$은 [[smallest-high-probability-sets|확률이 큰 집합의 크기]]의 것이다. $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]이고, 원소의 개수는 실수로도 본다. $A$와 $E$는 공집합이 아닌 유한집합, $p \in \operatorname{PM}(A)$이고, $n$은 자연수, $\delta$는 양의 실수이다.

다음이 성립한다. $1 - \operatorname{Fail}_p(f, g)$는 $(f, g)$가 맞게 되찾을 확률이다.

1. (맞게 되찾을 확률의 어림) $A^n$의 $E$로의 모든 고정 길이 부호화 $(f, g)$에서
   $$
   \begin{aligned}
   &1 - \operatorname{Fail}_p(f, g) \\
   &\le \frac{v}{n\delta^2} \\
   &\quad + |E| \exp(-n(\operatorname{H}(p) - \delta))
   \end{aligned}
   $$
   이다.
2. (엔트로피보다 적은 경우) $|E| \le \exp(n(\operatorname{H}(p) - 2\delta))$이면, $A^n$의 $E$로의 모든 고정 길이 부호화 $(f, g)$에서
   $$
   \begin{aligned}
   &1 - \operatorname{Fail}_p(f, g) \\
   &\le \frac{v}{n\delta^2} + \exp(-n\delta)
   \end{aligned}
   $$
   이다.
3. (**고정 길이 원천 부호화의 역**) $R$가 $R < \operatorname{H}(p)$인 실수이고 $0 < \lambda < 1$이라 하자. $\delta = (\operatorname{H}(p) - R)/2$로 두고, $n$이
   $$
   n \ge \frac{2v}{\lambda\delta^2}, \qquad n \ge \frac{1}{\delta} \ln \frac{2}{\lambda}
   $$
   를 만족한다고 하자. $|E| \le \exp(nR)$이면, $A^n$의 $E$로의 모든 고정 길이 부호화 $(f, g)$에서 $\operatorname{Fail}_p(f, g) \ge 1 - \lambda$이다. $n$의 문턱은 $p$, $R$, $\lambda$로만 정해지고 $E$와 $(f, g)$에는 달리지 않는다.
4. (필요한 개수와 자릿수) $0 < \lambda < 1$이라 하자.
   - (i) $\operatorname{Fail}_p(f, g) \le \lambda$인 $A^n$의 $E$로의 고정 길이 부호화 $(f, g)$가 있는 것은 정확히 $|E| \ge \operatorname{sz}_n(1 - \lambda)$일 때이다.
   - (ii) $B$가 유한집합이고 $d = |B| \ge 2$라 하자. $B$의 글자 $k$개로 적고 $\operatorname{Fail}_p(f, g) \le \lambda$인 고정 길이 부호화가 있는 $0$ 이상인 정수 $k$ 가운데 가장 작은 것이 있다. 그것을 $k_n$이라 하면
     $$
     \lim_{n \to \infty} \frac{k_n}{n} = \frac{\operatorname{H}(p)}{\ln d}
     $$
     이다. 이 극한은 $\lambda$에 달리지 않는다.
:::

:::english
$\operatorname{PM}(A)$ and the entropy $\operatorname{H}(p)$ are as in the entry on the entropy of a finite distribution; $A^n$ and the variance $v = \operatorname{Var}(\iota_p)$ of the self-information are as in the entry on the asymptotic equipartition property. Fixed-length source codes $(f, g)$, "written with $k$ letters", and the probability of failure $\operatorname{Fail}_p(f, g)$ are as in the entry on the fixed-length source coding theorem, and $\operatorname{sz}_n$ is as in the entry on smallest sets of high probability. $\exp$ and $\ln$ are the exponential function and the natural logarithm, and numbers of elements are also regarded as real numbers. $A$ and $E$ are nonempty finite sets, $p \in \operatorname{PM}(A)$, $n$ is a natural number, and $\delta$ is a positive real number.

The number $1 - \operatorname{Fail}_p(f, g)$ is the probability that $(f, g)$ recovers correctly.

1. (Bound for the probability of correct recovery) For every fixed-length source code $(f, g)$ from $A^n$ to $E$,
   $$
   \begin{aligned}
   &1 - \operatorname{Fail}_p(f, g) \\
   &\le \frac{v}{n\delta^2} \\
   &\quad + |E| \exp(-n(\operatorname{H}(p) - \delta)).
   \end{aligned}
   $$
2. (Less than the entropy) If $|E| \le \exp(n(\operatorname{H}(p) - 2\delta))$, then for every fixed-length source code $(f, g)$ from $A^n$ to $E$,
   $$
   \begin{aligned}
   &1 - \operatorname{Fail}_p(f, g) \\
   &\le \frac{v}{n\delta^2} + \exp(-n\delta).
   \end{aligned}
   $$
3. (**Converse of the fixed-length source coding theorem**) Let $R$ be a real number with $R < \operatorname{H}(p)$ and let $0 < \lambda < 1$. Put $\delta = (\operatorname{H}(p) - R)/2$ and suppose that
   $$
   n \ge \frac{2v}{\lambda\delta^2}, \qquad n \ge \frac{1}{\delta} \ln \frac{2}{\lambda}.
   $$
   If $|E| \le \exp(nR)$, then $\operatorname{Fail}_p(f, g) \ge 1 - \lambda$ for every fixed-length source code $(f, g)$ from $A^n$ to $E$. The threshold for $n$ is determined by $p$, $R$ and $\lambda$ alone and does not depend on $E$ or $(f, g)$.
4. (The number of elements and of letters needed) Let $0 < \lambda < 1$.
   - (i) A fixed-length source code $(f, g)$ from $A^n$ to $E$ with $\operatorname{Fail}_p(f, g) \le \lambda$ exists exactly when $|E| \ge \operatorname{sz}_n(1 - \lambda)$.
   - (ii) Let $B$ be a finite set with $d = |B| \ge 2$. Among the integers $k \ge 0$ for which there is a fixed-length source code written with $k$ letters of $B$ with $\operatorname{Fail}_p(f, g) \le \lambda$ there is a least one. If it is called $k_n$, then
     $$
     \lim_{n \to \infty} \frac{k_n}{n} = \frac{\operatorname{H}(p)}{\ln d}.
     $$
     This limit does not depend on $\lambda$.
:::

## 직관

모래를 그릇에 나누어 담는데, 그릇 하나에 담기는 양이 정해져 있다고 합시다. 그릇이 모자라면 어떤 순서로 담든 옮길 수 있는 양은 그릇의 수에 한 그릇의 양을 곱한 것을 넘지 못합니다. 여기서 그릇은 $E$의 원소이고, 한 그릇에 담기는 양은 전형 집합의 열 하나의 확률, 곧 많아야 $\exp(-n(\operatorname{H}(p) - \delta))$입니다. 전형 집합 밖의 열은 이보다 확률이 클 수도 있지만 모두 합쳐도 $v/(n\delta^2)$ 이하입니다. (1)은 이 두 양을 더한 것입니다.

[[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]와 (3)을 나란히 놓으면 엔트로피가 경계임이 보입니다. $R > \operatorname{H}(p)$이면 오류 확률을 원하는 만큼 작게 할 수 있고, $R < \operatorname{H}(p)$이면 $n$이 클 때 오류를 피할 수 없을 뿐 아니라 거의 언제나 틀립니다. $R = \operatorname{H}(p)$인 경우에 대해서는 두 정리 모두 아무 말도 하지 않습니다.

$R < \operatorname{H}(p)$라는 가정은 $\delta$를 양수로 잡을 때 쓰입니다. 부호화를 어떻게 고르는지는 증명의 어디에도 나오지 않고, 맞게 되찾는 열이 $|E|$개 이하라는 것만 쓰입니다.

## 증명

:::idea
맞게 되찾는 열의 집합은 원소가 $|E|$개 이하이다. 원소가 적은 집합의 확률은 [[smallest-high-probability-sets|확률이 큰 집합의 크기]]의 (2)로 누를 수 있다. (4)는 그 항목의 극한을 자릿수로 옮긴 것이다.
:::

:::hint
(3)에서는 (2)의 오른쪽 두 항이 저마다 $\lambda/2$ 이하가 되게 한다.
:::

:::hint
(4)의 (ii)에서 $k_n$은 $d^k \ge \operatorname{sz}_n(1 - \lambda)$인 가장 작은 $k$이다. $k_n - 1$에서는 이 부등식이 깨진다.
:::

:::proof
[[smallest-high-probability-sets|확률이 큰 집합의 크기]]의 번호를 "크기의 (2)"처럼, [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 번호를 "정리의 (1)"처럼 쓴다. $h = \operatorname{H}(p)$로 줄여 쓴다.

**(1)의 증명.** $S = \operatorname{Ok}(f, g)$로 두면 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $1 - \operatorname{Fail}_p(f, g) = P^n(S)$이고, 정리의 (1)의 (i)에 의해 $|S| \le |E|$이다. 크기의 (2)를 $S$에 쓰고 $|S|$를 $|E|$로 바꾼다.

**(2)의 증명.** [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
&|E| \exp(-n(h - \delta)) \\
&\le \exp(n(h - 2\delta) - n(h - \delta)) \\
&= \exp(-n\delta)
\end{aligned}
$$
이므로 (1)에서 나온다.

**(3)의 증명.** $R = h - 2\delta$이므로 (2)를 쓸 수 있다. $n$의 첫 조건에서 $v/(n\delta^2) \le \lambda/2$이다. 둘째 조건에서 $-n\delta \le -\ln(2/\lambda) = \ln(\lambda/2)$이므로([[laws-of-logarithm|로그의 성질]]의 (2)) [[exponential-function|지수함수]]의 (1), (2)에 의해 $\exp(-n\delta) \le \lambda/2$이다. 따라서 $1 - \operatorname{Fail}_p(f, g) \le \lambda$이다.

**(4)의 증명.** (i) $\operatorname{Fail}_p(f, g) \le \lambda$이면 $S = \operatorname{Ok}(f, g)$에서 $P^n(S) \ge 1 - \lambda$이므로 $\operatorname{sz}_n(1 - \lambda) \le |S| \le |E|$이다. 거꾸로 $|E| \ge \operatorname{sz}_n(1 - \lambda)$이면, $P^n(S) \ge 1 - \lambda$이고 $|S| = \operatorname{sz}_n(1 - \lambda)$인 $S \subseteq A^n$에 정리의 (1)의 (ii)를 쓴다.

(ii) $s_n = \operatorname{sz}_n(1 - \lambda)$로 쓰자. $B^{\{1, \dots, k\}}$의 원소는 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (1)의 (i)에 의해 $d^k$개이므로, (i)에 의해 조건을 만족하는 $k$는 정확히 $d^k \ge s_n$인 $k$이다. $d^k = \exp(k \ln d)$이고(지수함수의 덧셈 법칙의 (3)) $s_n \ge 1$이므로 이 조건은 $k \ln d \ge \ln s_n$과 같다. $\ln d > 0$이므로 그런 $k$가 있고, [[well-ordering-principle|정렬 원리]]의 (3)에 의해 가장 작은 것 $k_n$이 있다.

$(k_n - 1) \ln d < \ln s_n$임을 보이자. $k_n \ge 1$이면 $k_n - 1$은 조건을 만족하지 않는 $0$ 이상인 정수이므로 그렇고, $k_n = 0$이면 왼쪽은 음수이고 오른쪽은 $0$ 이상이다. 따라서
$$
\begin{aligned}
\frac{1}{\ln d} \cdot \frac{\ln s_n}{n} &\le \frac{k_n}{n} \\
&< \frac{1}{\ln d} \cdot \frac{\ln s_n}{n} + \frac{1}{n}
\end{aligned}
$$
이다. $0 < 1 - \lambda < 1$이므로 크기의 (4)에 의해 $\frac{1}{n} \ln s_n$은 $h$로 수렴하고, [[basic-limits]]의 (2)에 의해 $n^{-1}$은 $0$으로 수렴한다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (5)에 의해 양 끝이 모두 $h/\ln d$로 수렴하므로 [[squeeze-lemma|조임 정리]]에 의해 결론을 얻는다.
:::

## 예시와 반례

:::example[길이 1000인 열을 369비트로 적을 때]
$A = \{0, 1\}$, $p(0) = 9/10$, $p(1) = 1/10$이면 $\operatorname{H}(p) \approx 0.32508$, $v \approx 0.43450$입니다. $n = 1000$, $|E| = 2^{369}$이면 $\frac{1}{n} \ln |E| \approx 0.25577$이므로 $\delta \approx 0.03466$으로 (2)를 쓸 수 있습니다. 맞게 되찾을 확률은 어떤 고정 길이 부호화에서도 $0.362$ 이하입니다. $\exp(-n\delta)$는 $10^{-15}$ 정도이고, 나머지는 모두 $v/(n\delta^2)$입니다. 확률이 큰 열부터 $2^{369}$개를 모아 정확히 계산한 가장 큰 값은 약 $0.0012$로, 어림보다 훨씬 작습니다.
:::

:::example[균등 분포]
$p$가 $A$ 위의 균등 분포이면 맞게 되찾을 확률은 맞게 되찾는 열의 개수를 $|A^n|$으로 나눈 것이므로 $|E|/|A^n|$ 이하입니다. $R < \ln |A|$이고 $|E| \le \exp(nR)$이면 이 값은 $\exp(-n(\ln |A| - R))$ 이하입니다.
:::

:::counterexample[길이가 짧을 때 엔트로피보다 적은 개수로 적는 경우]
위의 $p$에서 $n = 1$, $|E| = 1$이라 합시다. $\frac{1}{n} \ln |E| = 0 < \operatorname{H}(p)$이지만 $g$가 늘 $0$을 내면 되찾기 오류 확률은 $1/10$입니다. (3)에서 $n$에 관한 조건을 빼면 틀립니다. $R = 0$, $\lambda = 1/2$이면 $\delta \approx 0.1625$이고 (3)의 두 문턱은 약 $65.8$과 $8.5$이므로 (3)은 $n \ge 66$에서 쓸 수 있습니다.
:::

## 확인 질문

:::check[$\operatorname{H}(p) = 0$이면 (3)은 무엇을 말하는가?]
아무것도 말하지 않습니다. $R < 0$이므로 $\exp(nR) < 1$이고, 공집합이 아닌 $E$는 $|E| \le \exp(nR)$을 만족할 수 없습니다. 실제로 이때는 $|E| = 1$로도 오류 없이 되찾습니다. (4)는 이 경우에도 성립하며 $k_n = 0$입니다.
:::

:::check[(4)의 (ii)에서 오류 확률을 $0.01$ 이하로 할 때와 $0.99$ 이하로 할 때 $k_n$은 같은가?]
같다고 할 수 없습니다. 같은 것은 $k_n/n$의 극한입니다. 허락하는 오류 확률이 크면 필요한 자릿수가 줄어들 수 있지만, 그 차이를 $n$으로 나눈 값은 $0$으로 갑니다. 오류 확률을 $0$으로 하라고 하면 사정이 달라져서, [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 (1)의 (iii)에 의해 $d^k \ge |\operatorname{supp} p|^n$이어야 합니다.
:::

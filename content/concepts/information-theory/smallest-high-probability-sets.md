---
title: 확률이 큰 집합의 크기
title_en: Smallest Sets of High Probability
aliases: [확률이 큰 집합의 크기, 확률이 λ 이상인 가장 작은 집합, smallest high probability set]
kind: theorem
proof: full
field: information-theory
msc: ["94A15", "60F05"]
level: undergrad
summary: 길이 n 인 열의 집합 가운데 확률이 λ 이상인 것의 가장 작은 원소의 개수를 sz(λ)라 하면, 0 < λ < 1 일 때 그 로그를 n 으로 나눈 값은 λ 와 상관없이 엔트로피로 수렴한다. 원소가 적은 집합의 확률을 위에서 누르는 어림과, 확률이 큰 열부터 차례로 모은 집합이 같은 개수의 집합 가운데 확률이 가장 크다는 것도 보인다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, well-ordering-principle, number-of-functions, real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, maximum-of-finite-set, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, limit-of-sequence, limit-is-unique, discrete-probability-space, properties-of-probability, entropy-of-a-finite-distribution, self-information-and-aep, typical-set]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 (4.13)–(4.16)과 그 앞뒤 문단, 각주 103 (p.38); 3절 (3.22), (3.23) (p.34)"
    checked: original
    note: "출처는 확률이 1 로 가는 다른 집합 B_δ 를 전형 집합 대신 써서 부호화하면 어떻게 되는지를 본다. 확률이 큰 두 집합의 교집합의 확률이 크다는 계산 (4.15)를 써서 'for small δ > 0 the set B_δ is similar to T_{N,δ}(p)' 라고 적는다. 이 항목의 (2)는 아무 집합 S 를 전형 집합 안과 밖으로 나누는 같은 발상이고, 결론을 S 의 원소의 개수로 적었다. 이 항목의 λ 는 1 로 가는 확률이 아니라 0 과 1 사이의 고정된 수이다. (4)의 극한은 전형 집합의 개수에 관한 출처의 (3.22)와 값이 같다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/source_coding_fl_converse.v:171–204 (step3, step4)"
    checked: original
    note: "출처는 맞게 되찾은 열의 집합의 확률을 전형 집합의 밖과 안으로 나누어, 밖은 δ 이하이고 안은 원소의 개수에 2^{−n(H − δ)}를 곱한 것 이하라고 어림한다. 이 항목의 (2)는 이 계산을 아무 부분집합 S 에 대해 적은 것이다. 출처는 길이가 충분히 클 때 전형 집합 밖의 확률을 δ 로 누르고, 이 항목은 v/(nδ²)로 누른다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, $A^n$, $p^n$, $P^n$과 정보량의 분산 $v = \operatorname{Var}(\iota_p)$는 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 것이다. $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]이고, 원소의 개수는 실수로도 본다. $A$는 공집합이 아닌 유한집합, $p \in \operatorname{PM}(A)$이고, $n$은 자연수, $\delta$는 양의 실수이다.

**확률이 $\lambda$ 이상인 집합의 가장 작은 크기.** $0 < \lambda \le 1$인 실수 $\lambda$에 대하여, $P^n(S) \ge \lambda$인 $S \subseteq A^n$의 원소의 개수 가운데 가장 작은 것을 $\operatorname{sz}_n(\lambda)$로 쓴다. $P^n(A^n) = 1$이므로 그런 $S$가 있고, [[well-ordering-principle|정렬 원리]]의 (3)에 의해 가장 작은 것이 있다. 이 수는 $p$에도 달리지만 기호에는 적지 않는다.

다음이 성립한다.

1. (간단한 성질) $0 < \lambda \le 1$이라 하자.
   - (i) $1 \le \operatorname{sz}_n(\lambda) \le |A^n|$이다. $\lambda \le \lambda' \le 1$이면 $\operatorname{sz}_n(\lambda) \le \operatorname{sz}_n(\lambda')$이다.
   - (ii) $S \subseteq A^n$이고 $|S| < \operatorname{sz}_n(\lambda)$이면 $P^n(S) < \lambda$이다.
   - (iii) $\operatorname{sz}_n(1) = |(\operatorname{supp} p)^n|$이다.
2. (원소의 개수로 누르는 확률) 모든 $S \subseteq A^n$에서
   $$
   \begin{aligned}
   &P^n(S) \le \frac{v}{n\delta^2} \\
   &\;\; + |S| \exp(-n(\operatorname{H}(p) - \delta))
   \end{aligned}
   $$
   이다.
3. (두 어림) $0 < \lambda < 1$이라 하자.
   - (i) 모든 $n$에서
     $$
     \begin{aligned}
     &\operatorname{sz}_n(\lambda) \\
     &\ge \Bigl( \lambda - \frac{v}{n\delta^2} \Bigr) \\
     &\quad \cdot \exp(n(\operatorname{H}(p) - \delta))
     \end{aligned}
     $$
     이다.
   - (ii) $n \ge \dfrac{v}{(1 - \lambda)\delta^2}$이면 $\operatorname{sz}_n(\lambda) \le \exp(n(\operatorname{H}(p) + \delta))$이다.
4. (극한은 $\lambda$에 달리지 않는다) $0 < \lambda < 1$이면
   $$
   \lim_{n \to \infty} \frac{1}{n} \ln \operatorname{sz}_n(\lambda) = \operatorname{H}(p)
   $$
   이다.
5. (확률이 큰 열부터 모으기) $U \subseteq A^n$이고, 모든 $x \in U$와 $y \in A^n - U$에서 $p^n(x) \ge p^n(y)$라 하자. $S \subseteq A^n$이고 $|S| \le |U|$이면 $P^n(S) \le P^n(U)$이다.
:::

:::english
$\operatorname{PM}(A)$, $\operatorname{supp} p$ and the entropy $\operatorname{H}(p)$ are as in the entry on the entropy of a finite distribution; $A^n$, $p^n$, $P^n$ and the variance $v = \operatorname{Var}(\iota_p)$ of the self-information are as in the entry on the asymptotic equipartition property. $\exp$ and $\ln$ are the exponential function and the natural logarithm, and numbers of elements are also regarded as real numbers. $A$ is a nonempty finite set, $p \in \operatorname{PM}(A)$, $n$ is a natural number, and $\delta$ is a positive real number.

**Smallest size of a set of probability at least $\lambda$.** For a real number $\lambda$ with $0 < \lambda \le 1$, let $\operatorname{sz}_n(\lambda)$ be the least number of elements of a set $S \subseteq A^n$ with $P^n(S) \ge \lambda$. Such $S$ exist since $P^n(A^n) = 1$, and there is a least number by (3) of the well-ordering principle. The number also depends on $p$, which is not shown in the symbol.

1. (Simple properties) Let $0 < \lambda \le 1$.
   - (i) $1 \le \operatorname{sz}_n(\lambda) \le |A^n|$. If $\lambda \le \lambda' \le 1$, then $\operatorname{sz}_n(\lambda) \le \operatorname{sz}_n(\lambda')$.
   - (ii) If $S \subseteq A^n$ and $|S| < \operatorname{sz}_n(\lambda)$, then $P^n(S) < \lambda$.
   - (iii) $\operatorname{sz}_n(1) = |(\operatorname{supp} p)^n|$.
2. (Bounding probability by the number of elements) For every $S \subseteq A^n$,
   $$
   \begin{aligned}
   &P^n(S) \le \frac{v}{n\delta^2} \\
   &\;\; + |S| \exp(-n(\operatorname{H}(p) - \delta)).
   \end{aligned}
   $$
3. (Two bounds) Let $0 < \lambda < 1$.
   - (i) For all $n$,
     $$
     \begin{aligned}
     &\operatorname{sz}_n(\lambda) \\
     &\ge \Bigl( \lambda - \frac{v}{n\delta^2} \Bigr) \\
     &\quad \cdot \exp(n(\operatorname{H}(p) - \delta)).
     \end{aligned}
     $$
   - (ii) If $n \ge \dfrac{v}{(1 - \lambda)\delta^2}$, then $\operatorname{sz}_n(\lambda) \le \exp(n(\operatorname{H}(p) + \delta))$.
4. (The limit does not depend on $\lambda$) If $0 < \lambda < 1$, then
   $$
   \lim_{n \to \infty} \frac{1}{n} \ln \operatorname{sz}_n(\lambda) = \operatorname{H}(p).
   $$
5. (Collecting the most probable sequences first) Let $U \subseteq A^n$ be such that $p^n(x) \ge p^n(y)$ for all $x \in U$ and $y \in A^n - U$. If $S \subseteq A^n$ and $|S| \le |U|$, then $P^n(S) \le P^n(U)$.
:::

## 직관

전체 확률 가운데 $\lambda$만큼을 담는 바구니를 가장 적은 개수의 열로 채우려 합니다. 확률이 큰 열부터 담는 것이 가장 좋은 방법이고, 그것이 (5)입니다. (4)는 이렇게 가장 아껴 담아도, 필요한 개수가 지수의 눈금에서는 전형 집합의 크기와 같다는 말입니다.

놀라운 점은 $\lambda$가 $0.01$이든 $0.99$이든 극한이 같다는 것입니다. 까닭은 (2)에 있습니다. $n$이 크면 전형 집합 밖에는 확률이 거의 없고, 안에서는 열 하나의 확률이 $\exp(-n(\operatorname{H}(p) - \delta))$를 넘지 않습니다. 그래서 확률을 $1/100$만 담으려 해도 열이 그 역수의 $1/100$개쯤은 있어야 합니다. $1/100$이라는 배수는 로그를 씌워 $n$으로 나누면 사라집니다.

$\lambda = 1$은 다릅니다. 확률이 양수이면 아무리 작아도 그 열을 빼놓을 수 없으므로 $\operatorname{supp} p$의 글자로 된 열을 모두 담아야 합니다. $\lambda < 1$이라는 가정은 (3)의 (ii)에서 전형 집합의 확률이 $\lambda$ 이상이 되게 할 때, $\lambda > 0$은 (4)에서 아래쪽 어림을 양수로 만들 때 쓰입니다.

## 증명

:::idea
$S$를 전형 집합 밖과 안으로 나눈다. 밖의 확률은 $v/(n\delta^2)$ 이하이고, 안에서는 열마다의 확률이 $\exp(-n(\operatorname{H}(p) - \delta))$ 이하이다. 위쪽 어림은 전형 집합 자신이 확률이 $\lambda$ 이상인 집합이라는 데서 나온다.
:::

:::hint
(4)에서는 $v/(n\delta^2) \le \lambda/2$가 되도록 $n$을 크게 잡으면 $\operatorname{sz}_n(\lambda) \ge (\lambda/2)\exp(n(\operatorname{H}(p) - \delta))$이다.
:::

:::hint
(5)는 $S - U$와 $U - S$를 견준다.
:::

:::proof
$h = \operatorname{H}(p)$, $T = \operatorname{Typ}_{n,\delta}(p)$([[typical-set|전형 집합]])로 줄여 쓴다. [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[properties-of-probability|확률의 기본 성질]]의 번호를 "확률의 (1)"처럼 쓴다. $A^n$은 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 그 부분집합은 모두 유한집합이고, 확률은 유한 합이다([[discrete-probability-space|이산 확률공간]]의 (3)).

**(1)의 증명.** (i) 공집합의 확률은 $0$이고 $\lambda > 0$이므로 $P^n(S) \ge \lambda$인 $S$는 공집합이 아니고 $|S| \ge 1$이다. $A^n$ 자신이 그런 집합이므로 $\operatorname{sz}_n(\lambda) \le |A^n|$이다. $P^n(S) \ge \lambda'$이면 $P^n(S) \ge \lambda$이므로 둘째 문장이 나온다. (ii) $P^n(S) \ge \lambda$이면 정의에 의해 $|S| \ge \operatorname{sz}_n(\lambda)$이다. (iii) 확률의 (9)에 의해 $P^n(S) = 1$인 것은 정확히 $A^n - S$에서 $p^n$의 값이 모두 $0$일 때, 곧 $\operatorname{supp} p^n \subseteq S$일 때이다. [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 (1)의 (ii)에 의해 $\operatorname{supp} p^n = (\operatorname{supp} p)^n$이고, 이것을 품는 집합의 원소의 개수는 유한집합의 부분집합의 (1)에 의해 이 집합의 원소의 개수 이상이다.

**(2)의 증명.** 확률의 (4), (1), (2)와 전형 집합의 (2)에 의해
$$
\begin{aligned}
P^n(S) &= P^n(S - T) + P^n(S \cap T) \\
&\le P^n(A^n - T) + P^n(S \cap T) \\
&\le \frac{v}{n\delta^2} + P^n(S \cap T)
\end{aligned}
$$
이다. $x \in T$이면 $p^n(x) \le \exp(-n(h - \delta))$이므로 합의 (4)의 (ii), (iv)와 $|S \cap T| \le |S|$에 의해 $P^n(S \cap T) \le |S| \exp(-n(h - \delta))$이다.

**(3)의 증명.** (i) $P^n(S) \ge \lambda$이고 $|S| = \operatorname{sz}_n(\lambda)$인 $S$에 (2)를 쓰면 $\lambda - v/(n\delta^2) \le |S| \exp(-n(h - \delta))$이다. 양수 $\exp(n(h - \delta))$를 곱하면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 (i)이다. (ii) $n$에 관한 가정에서 $v/(n\delta^2) \le 1 - \lambda$이므로 전형 집합의 (2)에 의해 $P^n(T) \ge \lambda$이다. 따라서 $\operatorname{sz}_n(\lambda) \le |T|$이고, 전형 집합의 (3)을 쓴다.

**(4)의 증명.** 양의 실수 $\eta$를 잡고 $\delta = \eta/2$로 둔다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해
$$
\frac{2v}{\lambda\delta^2}, \qquad \frac{v}{(1 - \lambda)\delta^2}, \qquad \frac{1}{\delta} \ln \frac{2}{\lambda}
$$
보다 모두 큰 자연수 $N$이 있다. $n \ge N$이라 하자. $v/(n\delta^2) \le \lambda/2$이므로 (3)의 (i)에 의해 $\operatorname{sz}_n(\lambda) \ge (\lambda/2)\exp(n(h - \delta))$이다. 자연로그는 순증가이므로 [[laws-of-logarithm|로그의 성질]]의 (1), (2)와 [[exponential-function|지수함수]]의 (1)에 의해
$$
\begin{aligned}
\frac{1}{n} \ln \operatorname{sz}_n(\lambda) &\ge h - \delta - \frac{1}{n} \ln \frac{2}{\lambda} \\
&> h - 2\delta = h - \eta
\end{aligned}
$$
이다. (3)의 (ii)에 의해 $\frac{1}{n} \ln \operatorname{sz}_n(\lambda) \le h + \delta < h + \eta$이다. 따라서 [[limit-of-sequence|수열의 극한]]의 (1)에 의해 극한이 $h$이다.

**(5)의 증명.** 합의 (5)의 (ii)에 의해 $|S| = |S \cap U| + |S - U|$, $|U| = |S \cap U| + |U - S|$이므로 $|S - U| \le |U - S|$이다. 확률도 같은 꼴로 나뉘므로 $P^n(S - U) \le P^n(U - S)$를 보이면 된다. $U - S = \emptyset$이면 $S - U$도 공집합이어서 두 확률이 모두 $0$이다. $U - S \ne \emptyset$이면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 유한집합 $\{p^n(x) : x \in U - S\}$의 최솟값 $c \ge 0$이 있다([[image-of-finite-set|유한집합의 상]]의 (1)). $y \in S - U$이면 가정에 의해 $p^n(y) \le c$이다. 따라서 합의 (4)의 (ii), (iv)에 의해
$$
\begin{aligned}
P^n(S - U) &\le |S - U|\,c \\
&\le |U - S|\,c \\
&\le P^n(U - S)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[길이 10에서 여러 λ의 값]
$A = \{0, 1\}$, $p(0) = 9/10$, $p(1) = 1/10$, $n = 10$이라 합시다. $1$이 적게 나오는 열일수록 확률이 큽니다. 모두 $0$인 열의 확률은 $(9/10)^{10} \approx 0.3487$이고, $1$이 한 번 나오는 열은 열 개이며 하나의 확률은 $(9/10)^9/10 \approx 0.0387$입니다.

(5)에 의해 확률이 큰 열부터 세면 됩니다. 확률이 $0.34$ 이상인 집합은 원소 하나로 되므로 $\operatorname{sz}_{10}(0.34) = 1$이고, $0.35$ 이상이려면 둘이 필요하므로 $\operatorname{sz}_{10}(0.35) = 2$입니다. $0.7$에서는 $1$이 한 번 나오는 열이 $(0.7 - 0.3487)/0.0387 \approx 9.07$개보다 많아야 하므로 열 개 모두 필요하고 $\operatorname{sz}_{10}(0.7) = 11$입니다. $\operatorname{sz}_{10}(1) = 2^{10} = 1024$입니다.
:::

:::example[길이가 커질 때]
같은 $p$에서 $\frac{1}{n} \ln \operatorname{sz}_n(\lambda)$를 컴퓨터로 정확히 세어 반올림하면, $\lambda = 0.1$과 $\lambda = 0.9$에서 $n = 100$이면 $0.2065$와 $0.3790$, $n = 1000$이면 $0.2941$과 $0.3473$, $n = 4000$이면 $0.3105$와 $0.3371$입니다. 둘 다 $\operatorname{H}(p) \approx 0.3251$ 쪽으로 다가갑니다.
:::

:::counterexample[λ가 1인 경우의 극한]
위의 $p$에서 $\operatorname{sz}_n(1) = 2^n$이므로 $\frac{1}{n} \ln \operatorname{sz}_n(1) = \ln 2 \approx 0.6931$입니다. $\operatorname{H}(p) \approx 0.3251$이 아닙니다. (4)에서 $\lambda < 1$을 $\lambda \le 1$로 바꾸면 틀립니다.
:::

## 확인 질문

:::check[$p$가 $A$ 위의 균등 분포이면 $\operatorname{sz}_n(\lambda)$는 무엇인가?]
모든 열의 확률이 $1/|A^n|$이므로 $P^n(S) = |S|/|A^n|$이고, $\operatorname{sz}_n(\lambda)$는 $\lambda|A^n|$ 이상인 정수 가운데 가장 작은 것입니다. 로그를 $n$으로 나눈 값은 $\ln |A| + \frac{1}{n}\ln \lambda$ 이상이고 $\ln |A|$ 이하이므로 (4)와 맞게 $\ln |A| = \operatorname{H}(p)$로 수렴합니다.
:::

:::check[$\operatorname{H}(p) = 0$이면 (3)과 (4)는 어떻게 되는가?]
$p(c) = 1$인 글자 $c$가 있고 $P^n(\{(c, \dots, c)\}) = 1$이므로 $0 < \lambda \le 1$인 모든 $\lambda$에서 $\operatorname{sz}_n(\lambda) = 1$입니다. (4)의 수열은 모든 항이 $0$입니다. $v = 0$이므로 (3)의 (i)의 오른쪽은 $\lambda\exp(-n\delta)$로 $1$보다 작고, (ii)의 오른쪽은 $\exp(n\delta)$로 $1$보다 큽니다.
:::

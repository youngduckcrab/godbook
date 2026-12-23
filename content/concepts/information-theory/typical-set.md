---
title: 전형 집합
title_en: Typical Sets
aliases: [전형 집합, 전형 열, typical set, typical sequence]
kind: definition
field: information-theory
msc: ["94A15", "60F05"]
level: undergrad
summary: 길이 n 인 열 가운데 확률이 exp(−n(H + δ)) 이상 exp(−n(H − δ)) 이하인 것 전체를 전형 집합이라 정의한다. n 이 커지면 이 집합의 확률이 1 로 가고, 원소의 개수는 모든 n 에서 exp(n(H + δ)) 이하이며 아래로도 같은 꼴로 어림된다. n 이 작으면 전형 집합이 공집합일 수 있고, 확률이 가장 큰 열이 들지 않을 수 있다.
requires: [finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, real-number-arithmetic, order-properties-of-reals, absolute-value, finite-sum-of-reals, finite-product-of-reals, power-of-a-real-number, sum-over-a-finite-set, natural-logarithm, exponential-function, laws-of-exponential-function, limits-preserve-inequalities, squeeze-lemma, discrete-probability-space, properties-of-probability, entropy-of-a-finite-distribution, bounds-of-entropy, kraft-mcmillan-inequality, self-information-and-aep]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "3절 (3.20), Theorem 3.5, (3.21)–(3.24), Exercise 3.6 (p.34), (3.28), (3.29)와 그 뒤 식 (p.35); 4절 (4.37)–(4.39) (p.41)"
    checked: original
    note: "정의는 출처의 (3.20)과 같다. (2)의 극한은 (3.21), (3)은 (3.23)의 오른쪽이며, 출처도 오른쪽 어림이 모든 N 에서 성립한다고 적는다. (3)과 (4)의 증명도 출처의 (3.28)과 그 뒤 계산과 같다. 출처의 아래쪽 어림은 충분히 큰 N 에서 (1 − δ)를 곱한 꼴이고, 이 항목의 (4)는 모든 n 에서 전형 집합의 확률이나 1 − v/(nδ²)를 곱한 꼴이다. 출처의 연습문제 3.6 은 정보량의 평균과 S(p)의 차가 δ 보다 작은 것과 전형 집합에 드는 것이 같은 조건이라고 적지만, (3.20)의 부등호는 ≤ 이므로 꼭 δ 만큼 떨어진 열에서는 둘이 다르다. (1)은 ≤ 로 적었다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/typ_seq.v:46–50 (typ_seq, set_typ_seq), 78 (TS_sup), 94 (typ_seq_definition_equiv2), 124 (Pr_TS_1), 190 (set_typ_seq_not0), 215 (TS_inf)"
    checked: original
    note: "정의(46–48줄)가 이 항목과 같고 로그의 밑은 2 이다. TS_sup 은 (3)이고, Pr_TS_1 과 TS_inf 는 길이가 σ²/ε³ 이상일 때 확률이 1 − ε 이상, 개수가 (1 − ε)·2^{n(H − ε)} 이상이라는 꼴이다. set_typ_seq_not0 은 같은 가정과 ε < 1 에서 전형 집합이 공집합이 아니라는 것으로 (2)의 끝 문장에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}(p)$, 정보량 $\iota_p(a)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 길이 $n$인 열의 집합 $A^n$, 열의 확률 $p^n(x)$와 확률 $P^n$, 정보량의 분산 $v = \operatorname{Var}(\iota_p)$는 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 것이다. $\exp$는 [[exponential-function|지수함수]]이고 원소의 개수는 실수로 본다. $A$는 공집합이 아닌 유한집합, $p \in \operatorname{PM}(A)$이고, $n$은 자연수, $\delta$는 양의 실수이다.

**전형 집합.** 집합
$$
\begin{aligned}
&\operatorname{Typ}_{n,\delta}(p) \\
&= \{x \in A^n : \\
&\qquad \exp(-n(\operatorname{H}(p) + \delta)) \le p^n(x) \\
&\qquad \le \exp(-n(\operatorname{H}(p) - \delta))\}
\end{aligned}
$$
를 $p$의 길이 $n$, 폭 $\delta$인 **전형 집합**(typical set)이라 한다.

다음이 성립한다.

1. (정보량의 평균으로 쓰기) $x \in \operatorname{Typ}_{n,\delta}(p)$인 것은 정확히 $p^n(x) > 0$이고
   $$
   \Bigl| \frac{1}{n} \sum_{i=1}^{n} \iota_p(x_i) - \operatorname{H}(p) \Bigr| \le \delta
   $$
   일 때이다.
2. (확률) $P^n(\operatorname{Typ}_{n,\delta}(p)) \ge 1 - \dfrac{v}{n\delta^2}$이고
   $$
   \lim_{n \to \infty} P^n(\operatorname{Typ}_{n,\delta}(p)) = 1
   $$
   이다. 특히 $n > v/\delta^2$이면 $\operatorname{Typ}_{n,\delta}(p)$는 공집합이 아니다.
3. (개수의 위쪽 어림) 모든 $n$에서
   $$
   |\operatorname{Typ}_{n,\delta}(p)| \le \exp(n(\operatorname{H}(p) + \delta))
   $$
   이다.
4. (개수의 아래쪽 어림) 모든 $n$에서
   $$
   \begin{aligned}
   &|\operatorname{Typ}_{n,\delta}(p)| \\
   &\ge P^n(\operatorname{Typ}_{n,\delta}(p)) \\
   &\qquad \cdot \exp(n(\operatorname{H}(p) - \delta)) \\
   &\ge \Bigl( 1 - \frac{v}{n\delta^2} \Bigr) \exp(n(\operatorname{H}(p) - \delta))
   \end{aligned}
   $$
   이다.
5. (확률이 양수인 글자들의 확률이 모두 같은 경우) 모든 $a \in \operatorname{supp} p$에서 $p(a) = 1/|\operatorname{supp} p|$이면, 모든 $n$과 $\delta$에서 $\operatorname{Typ}_{n,\delta}(p) = (\operatorname{supp} p)^n$이고 $|\operatorname{Typ}_{n,\delta}(p)| = |\operatorname{supp} p|^n = \exp(n \operatorname{H}(p))$이다. 특히 $\operatorname{H}(p) = 0$이면 $p(c) = 1$인 $c \in A$에 대하여 $\operatorname{Typ}_{n,\delta}(p) = \{(c, \dots, c)\}$이다.
:::

:::english
$\operatorname{PM}(A)$, $\operatorname{supp} p$, the entropy $\operatorname{H}(p)$ and the self-information $\iota_p(a)$ are as in the entry on the entropy of a finite distribution; the set $A^n$ of sequences of length $n$, the probability $p^n(x)$ of a sequence, the probability $P^n$, and the variance $v = \operatorname{Var}(\iota_p)$ of the self-information are as in the entry on the asymptotic equipartition property. $\exp$ is the exponential function, and numbers of elements are regarded as real numbers. $A$ is a nonempty finite set, $p \in \operatorname{PM}(A)$, $n$ is a natural number, and $\delta$ is a positive real number.

**Typical set.** The set
$$
\begin{aligned}
&\operatorname{Typ}_{n,\delta}(p) \\
&= \{x \in A^n : \\
&\qquad \exp(-n(\operatorname{H}(p) + \delta)) \le p^n(x) \\
&\qquad \le \exp(-n(\operatorname{H}(p) - \delta))\}
\end{aligned}
$$
is called the **typical set** of $p$ of length $n$ and width $\delta$.

1. (In terms of the average self-information) $x \in \operatorname{Typ}_{n,\delta}(p)$ exactly when $p^n(x) > 0$ and
   $$
   \Bigl| \frac{1}{n} \sum_{i=1}^{n} \iota_p(x_i) - \operatorname{H}(p) \Bigr| \le \delta.
   $$
2. (Probability) $P^n(\operatorname{Typ}_{n,\delta}(p)) \ge 1 - \dfrac{v}{n\delta^2}$ and
   $$
   \lim_{n \to \infty} P^n(\operatorname{Typ}_{n,\delta}(p)) = 1.
   $$
   In particular, if $n > v/\delta^2$ then $\operatorname{Typ}_{n,\delta}(p)$ is nonempty.
3. (Upper bound for the size) For all $n$,
   $$
   |\operatorname{Typ}_{n,\delta}(p)| \le \exp(n(\operatorname{H}(p) + \delta)).
   $$
4. (Lower bound for the size) For all $n$,
   $$
   \begin{aligned}
   &|\operatorname{Typ}_{n,\delta}(p)| \\
   &\ge P^n(\operatorname{Typ}_{n,\delta}(p)) \\
   &\qquad \cdot \exp(n(\operatorname{H}(p) - \delta)) \\
   &\ge \Bigl( 1 - \frac{v}{n\delta^2} \Bigr) \exp(n(\operatorname{H}(p) - \delta)).
   \end{aligned}
   $$
5. (All letters of positive probability equally likely) If $p(a) = 1/|\operatorname{supp} p|$ for all $a \in \operatorname{supp} p$, then for all $n$ and $\delta$ we have $\operatorname{Typ}_{n,\delta}(p) = (\operatorname{supp} p)^n$ and $|\operatorname{Typ}_{n,\delta}(p)| = |\operatorname{supp} p|^n = \exp(n \operatorname{H}(p))$. In particular, if $\operatorname{H}(p) = 0$, then $\operatorname{Typ}_{n,\delta}(p) = \{(c, \dots, c)\}$ for the $c \in A$ with $p(c) = 1$.
:::

## 직관

큰 도시에서 주민 한 사람을 마구잡이로 만난다고 합시다. 가장 흔한 성, 가장 흔한 나이, 가장 흔한 직업을 모두 갖춘 사람을 만날 수도 있지만, 대개는 어딘가 조금씩 흔하지 않은 데가 있는 사람을 만납니다. 조합 하나하나는 드물어도 그런 조합의 가짓수가 훨씬 많기 때문입니다. 긴 열에서도 확률의 대부분은 이렇게 가짓수가 많은 쪽에 있고, 전형 집합은 그쪽을 모은 것입니다.

$n$이 크면 원소의 확률이 모두 $\exp(-n\operatorname{H}(p))$ 근처이고 합쳐서 거의 $1$이므로, 원소는 $\exp(n\operatorname{H}(p))$개쯤 있어야 합니다. (3)과 (4)는 이 셈을 부등식으로 적은 것입니다. "쯤"은 지수에서의 말입니다. 위와 아래의 어림은 $\exp(2n\delta)$배 이상 떨어져 있고, 이 배수는 $n$과 함께 커집니다.

위쪽 어림 (3)은 확률의 합이 $1$ 이하라는 것만 쓰므로 $n$에 조건이 없습니다. 아래쪽 어림이 쓸모가 있으려면 전형 집합의 확률이 작지 않아야 하고, 그것은 (2)에서 $n$이 클 때 얻습니다. $n \le v/\delta^2$이면 (4)의 마지막 식은 $0$ 이하라서 아무것도 말하지 않습니다.

## 성질의 증명

:::proof
앞 항목 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 번호를 "앞의 (2)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼 쓴다. $h = \operatorname{H}(p)$, $T = \operatorname{Typ}_{n,\delta}(p)$로 줄여 쓴다. $A^n$이 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $T$도 유한집합이고, [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $P^n(T) = \sum_{x \in T} p^n(x)$이다.

**(1)의 증명.** $x \in T$이면 지수함수의 값이 양수이므로 $p^n(x) > 0$이다. 이제 $p^n(x) > 0$이라 하고 $s = \sum_{i=1}^{n} \iota_p(x_i)$라 하자. 앞의 (2)에 의해 $p^n(x) = \exp(-s)$이다. [[exponential-function|지수함수]]의 (2)에 의해 $x \in T$인 것은 정확히
$$
-n(h + \delta) \le -s \le -n(h - \delta)
$$
일 때, 곧 $h - \delta \le s/n \le h + \delta$일 때이고, 이것은 $|s/n - h| \le \delta$와 같다.

**(2)의 증명.** 앞의 (5)의 집합 $E_n$의 원소 $x$는 $p^n(x) > 0$이고 앞의 (2)에 의해 정보량의 평균과 $h$의 차의 절댓값이 $\delta$보다 작다. 따라서 (1)에 의해 $E_n \subseteq T$이다. [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해 $P^n(T) \ge P^n(E_n) \ge 1 - v/(n\delta^2)$이다. $P^n(E_n) \le P^n(T) \le 1$이고 앞의 (5)에 의해 $P^n(E_n)$은 $1$로 수렴하므로 [[squeeze-lemma|조임 정리]]에 의해 극한이 $1$이다. $n > v/\delta^2$이면 $P^n(T) > 0$이고, 공집합의 확률은 $0$이므로 $T \ne \emptyset$이다.

**(3)의 증명.** 합의 (4)의 (ii), (iv)에 의해
$$
\begin{aligned}
1 &\ge P^n(T) = \sum_{x \in T} p^n(x) \\
&\ge |T| \exp(-n(h + \delta))
\end{aligned}
$$
이다. 양변에 양수 $\exp(n(h + \delta))$를 곱하면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 (3)이다. $T = \emptyset$이어도 이 계산은 그대로 성립한다.

**(4)의 증명.** 마찬가지로 $P^n(T) = \sum_{x \in T} p^n(x) \le |T| \exp(-n(h - \delta))$이고, 양변에 $\exp(n(h - \delta))$를 곱하면 첫 부등식이다. 둘째 부등식은 (2)와 $\exp(n(h - \delta)) > 0$에서 나온다.

**(5)의 증명.** $r = |\operatorname{supp} p|$라 하자. [[bounds-of-entropy|엔트로피의 범위]]의 (3)에 의해 $h = \ln r$이고, $a \in \operatorname{supp} p$이면 $\iota_p(a) = \ln r = h$이다. $x \in (\operatorname{supp} p)^n$이면 앞의 (1)의 (ii)에 의해 $p^n(x) > 0$이고 정보량의 평균은 $h$이므로 (1)에 의해 $x \in T$이다. 거꾸로 $x \in T$이면 $p^n(x) > 0$이므로 $x \in (\operatorname{supp} p)^n$이다. [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (1)의 (i)에 의해 $(\operatorname{supp} p)^n$의 원소는 $r^n$개이고, 지수함수의 덧셈 법칙의 (3)에 의해 $\exp(nh) = \exp(\ln r)^n = r^n$이다. $\operatorname{H}(p) = 0$이면 엔트로피의 범위의 (1)에 의해 $p(c) = 1$인 $c$가 있고, 값의 합이 $1$이므로 $\operatorname{supp} p = \{c\}$이다.
:::

## 예시와 반례

:::example[길이 100, 폭 0.1인 전형 집합]
$A = \{0, 1\}$, $p(0) = 9/10$, $p(1) = 1/10$이면 $\operatorname{H}(p) \approx 0.3251$입니다. $1$이 $k$번 나오는 열의 정보량의 평균은 $\operatorname{H}(p) + (k/n - 1/10) \ln 9$이므로, (1)에 의해 $\operatorname{Typ}_{n,\delta}(p)$는 $|k/n - 1/10| \le \delta/\ln 9$인 열 전체입니다. $\delta = 0.1$이면 $\delta/\ln 9 \approx 0.0455$이고, $n = 100$에서 이것은 $6 \le k \le 14$라는 조건입니다.

이 전형 집합의 확률은 약 $0.870$이고 원소는 약 $5.25 \times 10^{16}$개입니다. (3)의 위쪽 어림은 약 $2.89 \times 10^{18}$이고, $A^{100}$의 원소는 $2^{100} \approx 1.27 \times 10^{30}$개입니다. 전체의 $10^{13}$분의 $1$도 되지 않는 열들이 확률의 대부분을 갖습니다. (2)의 어림 $1 - v/(n\delta^2) \approx 0.565$는 실제 확률보다 꽤 작습니다.
:::

:::counterexample[확률이 가장 큰 열이 전형 집합에 들지 않는 경우]
위의 예에서 $A^{100}$의 원소 가운데 확률이 가장 큰 것은 모든 글자가 $0$인 열이고 그 확률은 $(9/10)^{100} \approx 2.66 \times 10^{-5}$입니다. 정보량의 평균은 $\ln(10/9) \approx 0.105$로 $\operatorname{H}(p) - \delta \approx 0.225$보다 작으므로 이 열은 전형 집합에 들지 않습니다. 전형 집합은 확률이 큰 열부터 차례로 모은 집합이 아닙니다.
:::

:::counterexample[전형 집합이 비는 작은 길이]
같은 $p$와 $\delta = 0.1$에서 $1 \le n \le 6$이면 $\operatorname{Typ}_{n,\delta}(p) = \emptyset$입니다. $k = 0$이면 $k/n = 0$이고 $k \ge 1$이면 $k/n \ge 1/6 \approx 0.167$인데, 조건 $|k/n - 1/10| \le 0.0455\ldots$는 $k/n$이 약 $0.055$와 약 $0.146$ 사이에 있을 것을 요구하기 때문입니다. $n = 7$이면 $1/7 \approx 0.143$이므로 $1$이 한 번 나오는 열 일곱 개가 들어옵니다. (2)의 $n$에 관한 조건을 빼면 공집합이 아니라는 결론이 틀릴 수 있습니다.
:::

:::example[확률이 0인 글자가 있는 균등한 분포]
$A = \{a, b, c\}$, $p(a) = p(b) = 1/2$, $p(c) = 0$이면 (5)에 의해 전형 집합은 $a$와 $b$만으로 된 길이 $n$인 열 $2^n$개입니다. $c$가 한 번이라도 나오는 열은 확률이 $0$이어서 들지 않습니다.
:::

## 확인 질문

:::check[전형 집합의 두 원소의 확률은 거의 같은가?]
비로는 그렇지 않을 수 있습니다. 정의가 주는 것은 두 확률의 비가 $\exp(2n\delta)$ 이하라는 것뿐입니다. 길이 $100$, 폭 $0.1$인 위의 예에서 $1$이 $6$번 나오는 열의 확률은 $14$번 나오는 열의 확률의 $9^8 = 43046721$배입니다. 거의 같은 것은 확률에 $-\ln$을 씌워 $n$으로 나눈 값입니다.
:::

:::check[$0 < \delta \le \delta'$이면 $\operatorname{Typ}_{n,\delta}(p) \subseteq \operatorname{Typ}_{n,\delta'}(p)$인가?]
그렇습니다. (1)에서 정보량의 평균과 $\operatorname{H}(p)$의 차의 절댓값이 $\delta$ 이하이면 $\delta'$ 이하이고, $p^n(x) > 0$이라는 조건은 폭과 상관없습니다.
:::

---
title: 고정 길이 원천 부호화 정리
title_en: Fixed-Length Source Coding Theorem
aliases: [고정 길이 부호화, 원천 부호화 정리, 되찾기 오류 확률, 섀넌의 원천 부호화 정리, source coding theorem, fixed-length source code, data compression]
kind: theorem
proof: full
field: information-theory
msc: ["94A29", "94A15"]
level: undergrad
summary: 길이 n 인 열을 유한집합 E 의 원소로 적었다가 되찾는 함수의 쌍을 고정 길이 부호화라 하고, 되찾은 열이 원래의 열과 다를 확률을 정의한다. 맞게 되찾는 열은 많아야 |E|개이고, |E|개까지는 어느 열이든 골라 맞게 되찾을 수 있다. 그래서 |E|가 exp(n(H + δ)) 이상이면 오류 확률이 v/(nδ²) 이하인 고정 길이 부호화가 있다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, archimedean-property, power-of-a-real-number, sum-over-a-finite-set, natural-logarithm, exponential-function, laws-of-exponential-function, discrete-probability-space, properties-of-probability, entropy-of-a-finite-distribution, bounds-of-entropy, kraft-mcmillan-inequality, self-information-and-aep, typical-set, smallest-high-probability-sets]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 (4.31)–(4.34), Theorem 4.7 과 그 증명의 첫 경우, (4.37)–(4.42) (p.40–41)"
    checked: original
    note: "출처의 부호화 E_N : A^N → 2^{ℓ_N}, 복호 D_N 과 F_N(4.31)이 이 항목의 f, g 와 되찾기 오류 확률이다. 출처는 비트열로 적고 이 항목은 아무 유한집합 E 로 적었으며, 자릿수로 적은 꼴은 (4)이다. 전형 집합에서 단사인 부호화를 쓰는 것과 어림 (4.42)는 (2), (3)의 증명과 같다. 출처가 적은 첫 경우의 증명은 전송률 R > S₂(p) 를 고정한 꼴이다. 출처는 ε = (R − S₂(p))/2 로 두고, 이 항목은 개수의 어림에 등호가 있어도 되므로 δ = R − H(p)로 둔다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/source_code.v:31–35 (encT, decT, scode), 57–59 (scode_fl, SrcRate), 67 (SrcErrRate); source_coding_fl_direct.v:35–48 (f, phi), 63 (f_phi), 156 (source_coding'), 227 (source_coding_direct); source_coding_fl_converse.v:116–131 (no_failure, no_failure_sup)"
    checked: original
    note: "출처의 부호화는 집합 S 의 원소에 차례의 번호를 이진법으로 적은 비트열을 주고, S 밖의 열은 모두 0 인 비트열로 보낸다(35–40줄). 이 항목의 (1)의 (ii)와 같은 생각이며, 출처는 S 밖의 열을 위해 비트열 하나를 따로 비워 두어 |S| < 2ⁿ 을 가정한다(61줄). 정리(227줄)는 엔트로피보다 큰 분수의 비율마다 그 비율이고 오류 확률이 ε 이하인 부호화가 어떤 길이에서 있다는 꼴이고, 이 항목의 (3)은 정해진 문턱 이상인 모든 길이에서의 꼴이다. (1)의 (i)은 no_failure_sup 의 증명이 맞게 되찾은 열의 개수를 비트열의 개수로 누르는 단계와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, $A^n$, $p^n$, $P^n$과 정보량의 분산 $v = \operatorname{Var}(\iota_p)$는 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 것이다. $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]이고, 원소의 개수는 실수로도 본다. $A$는 공집합이 아닌 유한집합, $p \in \operatorname{PM}(A)$이고, $n$은 자연수, $\delta$와 $\lambda$는 양의 실수이다.

**고정 길이 부호화.** $E$를 공집합이 아닌 유한집합이라 하자. 함수
$$
f : A^n \to E, \qquad g : E \to A^n
$$
의 순서쌍 $(f, g)$를 $A^n$의 $E$로의 **고정 길이 부호화**(fixed-length source code)라 하고, $f$를 부호화 함수, $g$를 복호 함수라 한다. $f$가 단사라고 가정하지 않는다. $B$가 공집합이 아닌 유한집합이고 $k$가 $0$ 이상인 정수일 때 $E = B^{\{1, \dots, k\}}$, 곧 길이가 $k$인 $B$ 위의 기호열 전체의 집합이면 $B$의 글자 $k$개로 적는 고정 길이 부호화라 한다.

**되찾기 오류 확률.** $g(f(x)) = x$인 $x \in A^n$을 $(f, g)$가 **맞게 되찾는** 열이라 하고, 그런 열 전체의 집합을 $\operatorname{Ok}(f, g)$로 쓴다.
$$
\operatorname{Fail}_p(f, g) = P^n(A^n - \operatorname{Ok}(f, g))
$$
를 $(f, g)$의 **되찾기 오류 확률**이라 한다.

다음이 성립한다. 아래에서 $E$는 공집합이 아닌 유한집합이다.

1. (맞게 되찾는 열의 집합)
   - (i) $(f, g)$가 $A^n$의 $E$로의 고정 길이 부호화이면 $|\operatorname{Ok}(f, g)| \le |E|$이다.
   - (ii) $S \subseteq A^n$이고 $|S| \le |E|$이면 $S \subseteq \operatorname{Ok}(f, g)$인 $A^n$의 $E$로의 고정 길이 부호화 $(f, g)$가 있다. 이때 $\operatorname{Fail}_p(f, g) \le 1 - P^n(S)$이다.
   - (iii) $\operatorname{Fail}_p(f, g) = 0$인 $A^n$의 $E$로의 고정 길이 부호화가 있는 것은 정확히 $|E| \ge |\operatorname{supp} p|^n$일 때이다.
2. (엔트로피보다 조금 많으면 된다) $|E| \ge \exp(n(\operatorname{H}(p) + \delta))$이면
   $$
   \operatorname{Fail}_p(f, g) \le \frac{v}{n\delta^2}
   $$
   인 $A^n$의 $E$로의 고정 길이 부호화 $(f, g)$가 있다.
3. (**고정 길이 원천 부호화 정리**) $R$가 $R > \operatorname{H}(p)$인 실수이고
   $$
   n \ge \frac{v}{\lambda(R - \operatorname{H}(p))^2}
   $$
   이라 하자. $|E| \ge \exp(nR)$이면 $\operatorname{Fail}_p(f, g) \le \lambda$인 $A^n$의 $E$로의 고정 길이 부호화 $(f, g)$가 있다. $n$의 문턱은 $p$, $R$, $\lambda$로만 정해진다.
4. (글자의 개수로 쓴 꼴) $B$가 유한집합이고 $d = |B| \ge 2$이며 $R$와 $n$이 (3)과 같다고 하자. $k$가 $0$ 이상인 정수이고 $k \ln d \ge nR$이면, $B$의 글자 $k$개로 적고 $\operatorname{Fail}_p(f, g) \le \lambda$인 고정 길이 부호화가 있다. 그런 $k$ 가운데
   $$
   \frac{R}{\ln d} \le \frac{k}{n} < \frac{R}{\ln d} + \frac{1}{n}
   $$
   인 것이 정확히 하나 있다.
:::

:::english
$\operatorname{PM}(A)$, $\operatorname{supp} p$ and the entropy $\operatorname{H}(p)$ are as in the entry on the entropy of a finite distribution; $A^n$, $p^n$, $P^n$ and the variance $v = \operatorname{Var}(\iota_p)$ of the self-information are as in the entry on the asymptotic equipartition property. $\exp$ and $\ln$ are the exponential function and the natural logarithm, and numbers of elements are also regarded as real numbers. $A$ is a nonempty finite set, $p \in \operatorname{PM}(A)$, $n$ is a natural number, and $\delta$ and $\lambda$ are positive real numbers.

**Fixed-length source code.** Let $E$ be a nonempty finite set. A pair $(f, g)$ of functions
$$
f : A^n \to E, \qquad g : E \to A^n
$$
is called a **fixed-length source code** from $A^n$ to $E$; $f$ is the encoding function and $g$ the decoding function. We do not assume that $f$ is injective. If $B$ is a nonempty finite set, $k$ is an integer with $k \ge 0$, and $E = B^{\{1, \dots, k\}}$ is the set of all strings of length $k$ over $B$, we speak of a fixed-length source code written with $k$ letters of $B$.

**Probability of failure.** A sequence $x \in A^n$ with $g(f(x)) = x$ is said to be **recovered correctly** by $(f, g)$, and $\operatorname{Ok}(f, g)$ is the set of all such sequences. The number
$$
\operatorname{Fail}_p(f, g) = P^n(A^n - \operatorname{Ok}(f, g))
$$
is called the **probability of failure** of $(f, g)$.

Below, $E$ is a nonempty finite set.

1. (The set of correctly recovered sequences)
   - (i) If $(f, g)$ is a fixed-length source code from $A^n$ to $E$, then $|\operatorname{Ok}(f, g)| \le |E|$.
   - (ii) If $S \subseteq A^n$ and $|S| \le |E|$, then there is a fixed-length source code $(f, g)$ from $A^n$ to $E$ with $S \subseteq \operatorname{Ok}(f, g)$. Then $\operatorname{Fail}_p(f, g) \le 1 - P^n(S)$.
   - (iii) A fixed-length source code from $A^n$ to $E$ with $\operatorname{Fail}_p(f, g) = 0$ exists exactly when $|E| \ge |\operatorname{supp} p|^n$.
2. (Slightly more than the entropy suffices) If $|E| \ge \exp(n(\operatorname{H}(p) + \delta))$, then there is a fixed-length source code $(f, g)$ from $A^n$ to $E$ with
   $$
   \operatorname{Fail}_p(f, g) \le \frac{v}{n\delta^2}.
   $$
3. (**Fixed-length source coding theorem**) Let $R$ be a real number with $R > \operatorname{H}(p)$ and let
   $$
   n \ge \frac{v}{\lambda(R - \operatorname{H}(p))^2}.
   $$
   If $|E| \ge \exp(nR)$, then there is a fixed-length source code $(f, g)$ from $A^n$ to $E$ with $\operatorname{Fail}_p(f, g) \le \lambda$. The threshold for $n$ is determined by $p$, $R$ and $\lambda$ alone.
4. (In terms of the number of letters) Let $B$ be a finite set with $d = |B| \ge 2$, and let $R$ and $n$ be as in (3). If $k$ is an integer with $k \ge 0$ and $k \ln d \ge nR$, then there is a fixed-length source code written with $k$ letters of $B$ with $\operatorname{Fail}_p(f, g) \le \lambda$. Among such $k$ there is exactly one with
   $$
   \frac{R}{\ln d} \le \frac{k}{n} < \frac{R}{\ln d} + \frac{1}{n}.
   $$
:::

## 직관

보관함의 칸이 $|E|$개 있고, 나올 수 있는 열마다 어느 칸에 넣을지를 미리 정해 둔다고 합시다. 나중에 칸의 번호만 보고 열을 되찾으려면 한 칸에서 꺼낼 열은 하나로 정해 두어야 합니다. 그러니 아무리 잘 정해도 맞게 되찾는 열은 칸의 수를 넘지 못합니다. 거꾸로 칸의 수만큼은 어떤 열들이든 골라 저마다의 칸을 줄 수 있습니다. 그것이 (1)입니다.

그러므로 문제는 "칸의 수만큼의 열로 확률을 얼마나 모을 수 있는가"로 바뀝니다. 모든 열을 틀림없이 되찾으려면 확률이 양수인 열마다 칸이 있어야 합니다. 그런데 $n$이 클 때 틀릴 확률을 조금만 허락하면 전형 집합의 열에만 칸을 주어도 됩니다. 전형 집합의 크기는 $\exp(n(\operatorname{H}(p) + \delta))$ 이하이므로 (2)와 (3)이 나옵니다.

$R > \operatorname{H}(p)$라는 가정은 폭 $\delta = R - \operatorname{H}(p)$를 양수로 잡을 때 쓰입니다. $v > 0$이면, $R$가 엔트로피에 가까울수록 문턱은 $(R - \operatorname{H}(p))^{-2}$의 꼴로 커집니다. 이 문턱은 있으면 충분한 길이이지 꼭 필요한 길이는 아닙니다.

## 증명

:::idea
맞게 되찾는 열에서는 $f$가 단사이므로 개수가 $|E|$ 이하이다. 거꾸로 $S$의 원소에 서로 다른 $E$의 원소를 주고 나머지 열은 아무 한 원소로 보내면 $S$의 열을 모두 맞게 되찾는다. $S$를 전형 집합으로 잡는다.
:::

:::hint
(1)의 (ii)에서 $S$에서 $E$로의 단사 하나와 $A^n$의 원소 하나, $E$의 원소 하나만 정하면 $f$와 $g$를 식으로 쓸 수 있다.
:::

:::hint
전형 집합이 공집합이면 (2)의 오른쪽이 $1$ 이상이다. 따로 다루지 않아도 (1)의 (ii)가 이 경우를 품는다.
:::

:::proof
**(1)의 증명.** (i) $x, y \in \operatorname{Ok}(f, g)$이고 $f(x) = f(y)$이면 $x = g(f(x)) = g(f(y)) = y$이다. 따라서 $f$의 $\operatorname{Ok}(f, g)$로의 제한은 $E$로의 단사이고, [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 3에 의해 $|\operatorname{Ok}(f, g)| \le |E|$이다.

(ii) 같은 항목의 3에 의해 단사 $j : S \to E$가 있다. $A^n$의 원소 $x_0$과 $E$의 원소 $e_0$을 하나씩 잡는다. $x \in S$이면 $f(x) = j(x)$, $x \in A^n - S$이면 $f(x) = e_0$으로 정한다. $w \in E$가 $j(S)$의 원소이면 $j(x) = w$인 $x \in S$가 하나뿐이므로 그것을 $g(w)$로 하고, $w \notin j(S)$이면 $g(w) = x_0$으로 정한다. $x \in S$이면 $g(f(x)) = g(j(x)) = x$이므로 $S \subseteq \operatorname{Ok}(f, g)$이다. [[properties-of-probability|확률의 기본 성질]]의 (1), (2)에 의해 $\operatorname{Fail}_p(f, g) \le P^n(A^n - S) = 1 - P^n(S)$이다.

(iii) $S_0 = (\operatorname{supp} p)^n$으로 두자. [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 (1)의 (ii)에 의해 $S_0 = \operatorname{supp} p^n$이고, [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (1)의 (i)에 의해 $|S_0| = |\operatorname{supp} p|^n$이다. [[discrete-probability-space|이산 확률공간]]의 (2)에 의해 $\operatorname{Fail}_p(f, g) = 0$인 것은 정확히 $\operatorname{Ok}(f, g)$ 밖에서 $p^n$의 값이 모두 $0$일 때, 곧 $S_0 \subseteq \operatorname{Ok}(f, g)$일 때이다. 그런 $(f, g)$가 있으면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)과 (i)에 의해 $|S_0| \le |E|$이고, 거꾸로 $|S_0| \le |E|$이면 $S = S_0$으로 (ii)를 쓴다.

**(2)의 증명.** $S = \operatorname{Typ}_{n,\delta}(p)$로 두면 [[typical-set|전형 집합]]의 (3)에 의해 $|S| \le \exp(n(\operatorname{H}(p) + \delta)) \le |E|$이다. (1)의 (ii)의 $(f, g)$에서 전형 집합의 (2)에 의해 $\operatorname{Fail}_p(f, g) \le 1 - P^n(S) \le v/(n\delta^2)$이다.

**(3)의 증명.** $\delta = R - \operatorname{H}(p) > 0$으로 두면 $|E| \ge \exp(nR) = \exp(n(\operatorname{H}(p) + \delta))$이다. (2)와 $n$에 관한 가정에 의해 $\operatorname{Fail}_p(f, g) \le v/(n\delta^2) \le \lambda$인 $(f, g)$가 있다.

**(4)의 증명.** $E = B^{\{1, \dots, k\}}$로 두면 크래프트–맥밀런 부등식의 (1)의 (i)에 의해 $|E| = d^k$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)과 [[exponential-function|지수함수]]의 (1), (2)에 의해 $d^k = \exp(k \ln d) \ge \exp(nR)$이다. 그래서 (3)을 쓸 수 있다.

$d \ge 2$이므로 $\ln d > 0$이다. $t = nR/\ln d$로 두자. [[bounds-of-entropy|엔트로피의 범위]]의 (1)에 의해 $R > \operatorname{H}(p) \ge 0$이므로 $t > 0$이다. [[archimedean-property|아르키메데스 성질]]의 (4)를 $-t$에 쓰면 $m - 1 \le -t < m$인 정수 $m$이 정확히 하나 있다. $k = 1 - m$으로 두면 이 조건은 $t \le k < t + 1$과 같다. 이 $k$는 양의 정수이고 $k \ln d \ge nR$를 만족하며, 부등식을 $n$으로 나누면 진술의 식이다.
:::

## 예시와 반례

:::example[세 글자를 두 비트로]
$A = B = \{0, 1\}$, $p(0) = 9/10$, $p(1) = 1/10$, $n = 3$, $k = 2$라 합시다. $1$이 많아야 한 번 나오는 네 열에 저마다 두 글자를 줍니다.
$$
\begin{gathered}
000 \to 00, \quad 100 \to 01, \\
010 \to 10, \quad 001 \to 11
\end{gathered}
$$
나머지 네 열은 모두 $00$으로 보내고, 복호는 화살표를 거꾸로 따라갑니다. 맞게 되찾을 확률은 $0.729 + 3 \cdot 0.081 = 0.972$이므로 되찾기 오류 확률은 $0.028$입니다. 세 글자에 세 비트가 아니라 두 비트를 썼습니다.
:::

:::example[오류가 없어야 하는 경우]
같은 $p$에서 $\operatorname{supp} p = \{0, 1\}$이므로 (1)의 (iii)에 의해 되찾기 오류 확률이 $0$이려면 $|E| \ge 2^n$이어야 합니다. $E = \{0, 1\}^{\{1, \dots, k\}}$이면 $k \ge n$이라서 자릿수를 하나도 줄일 수 없습니다. 오류를 조금 허락하는 (3)에서는 $n$이 클 때 글자마다 $\operatorname{H}(p)/\ln 2 \approx 0.469$보다 조금 큰 비트이면 됩니다.
:::

:::counterexample[전형 집합이 비어 있는 작은 길이]
같은 $p$에서 $n = 1$, $\delta = 0.1$이면 [[typical-set|전형 집합]]은 공집합입니다. $\exp(\operatorname{H}(p) + \delta) \approx 1.53$이므로 $|E| = 2$이면 (2)의 가정이 성립하고, 두 글자를 그대로 적으면 오류가 없습니다. 그런데 (2)가 말하는 것은 되찾기 오류 확률이 $v/(n\delta^2) \approx 43.5$ 이하라는 것뿐이라 아무 정보가 없습니다. (2)의 부등식은 모든 $n$에서 참이지만 $n$이 $v/\delta^2$보다 클 때에만 쓸모가 있습니다.
:::

## 확인 질문

:::check[$|E| = 1$이면 되찾기 오류 확률은 얼마까지 작아질 수 있는가?]
(1)의 (i)에 의해 맞게 되찾는 열은 하나 이하이므로, 가장 작은 되찾기 오류 확률은 $1 - \max\{p^n(x) : x \in A^n\}$입니다. 복호 함수가 확률이 가장 큰 열을 내면 됩니다. $\operatorname{H}(p) = 0$이면 그 열의 확률이 $1$이라서 오류가 없습니다.
:::

:::check[이 정의의 부호화 함수 $f$와 부호 이론의 부호화 함수는 어떻게 다른가?]
[[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 부호화 함수는 단사이고, 전해지는 동안 생긴 오류를 고치려고 자릿수를 늘립니다. 여기의 $f$는 단사가 아니어도 되고 자릿수를 줄이는 데 씁니다. 여기서 틀리는 까닭은 글자가 잘못 전해져서가 아니라 서로 다른 열이 $E$의 같은 원소로 가기 때문입니다.
:::

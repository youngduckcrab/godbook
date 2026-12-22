---
title: 정수의 유한집합의 번호
title_en: Code of a Finite Set of Integers
aliases: [집합의 번호, 유한집합의 번호, code of a finite set]
kind: definition
field: algebraic-topology
msc: ["55U10", "05E45"]
level: undergrad
summary: 정수 v 의 자리 μ(v) 를 v 가 0 이상이면 2v, 음수이면 −2v − 1 로 정하고, 정수의 유한집합 σ 의 번호 c(σ) 를 σ 의 원소마다의 2^{μ(v)} 의 합으로 정한다. 서로 다른 유한집합의 번호는 다르고, 한 집합이 다른 집합의 진부분집합이면 번호가 더 작다. 그래서 진부분집합으로 이어지는 집합의 열은 번호가 커지는 정수의 열이 된다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, subset-of-finite-set, image-of-finite-set, even-and-odd, prime-number, well-ordering-principle, mathematical-induction, order-properties-of-reals, maximum-of-finite-set, power-of-a-real-number, sum-over-a-finite-set]
sources:
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "3절 Review of Subdivision, Example 3.5, p.5"
    checked: original
    note: "출처는 무게중심 세분의 꼭짓점을 단체 σ 의 무게중심 b_σ, 곧 벡터공간 ℝ^V 의 점으로 둔다. 이 사이트의 단체 복합체는 꼭짓점이 정수이므로, 단체마다 정수 하나를 정해 주는 이 번호를 b_σ 대신 꼭짓점으로 쓴다. 번호 c(σ)와 그 성질의 진술과 증명은 이 출처의 것이 아니다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
유한집합과 "원소를 $n$개 갖는다"는 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. $0$ 이상인 정수 $n$에 대한 거듭제곱 $2^n$($2^0 = 1$)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, 실수의 합 $\sum_{v \in \sigma}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $0$ 이상인 정수 전체의 집합을 $\mathbb{Z}_{\ge 0}$로 쓴다. 최댓값 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

**정수의 자리.** 정수 $v$에 대하여
$$
\mu(v) = \begin{cases} 2v & (v \ge 0) \\ -2v - 1 & (v < 0) \end{cases}
$$
로 둔다. $v \ge 0$이면 $\mu(v) \ge 0$이고, $v < 0$이면 $v \le -1$이므로 $\mu(v) \ge 1$이다. 곧 $\mu$는 $\mathbb{Z}$에서 $\mathbb{Z}_{\ge 0}$로의 함수이다. 기호 $\mu$는 번호를 정하고 셈할 때만 쓰며, 정수론의 뫼비우스 함수나 측도의 $\mu$와는 다른 것이다.

**집합의 번호.** $\mathbb{Z}$의 유한 부분집합 $\sigma$에 대하여
$$
c(\sigma) = \sum_{v \in \sigma} 2^{\mu(v)}
$$
을 $\sigma$의 **번호**(code)라 한다. $c(\emptyset) = 0$이다.

다음이 성립한다. 아래에서 $\sigma$, $\tau$는 $\mathbb{Z}$의 유한 부분집합이다.

1. (자리) $\mu : \mathbb{Z} \to \mathbb{Z}_{\ge 0}$는 [[injective-surjective-bijective|전단사]]이다.
2. (번호의 값과 포함)
   - (i) $c(\sigma)$는 정수이고 $c(\sigma) \ge |\sigma|$이다. 특히 $\sigma \ne \emptyset$이면 $c(\sigma) \ge 1$이다. $v \in \mathbb{Z}$이면 $c(\{v\}) = 2^{\mu(v)}$이다.
   - (ii) $\sigma \cap \tau = \emptyset$이면 $c(\sigma \cup \tau) = c(\sigma) + c(\tau)$이다.
   - (iii) $\sigma \subseteq \tau$이면 $c(\sigma) \le c(\tau)$이고, $\sigma \subseteq \tau$이고 $\sigma \ne \tau$이면 $c(\sigma) < c(\tau)$이다.
3. (가장 큰 자리) $\sigma \ne \emptyset$이고 $m = \max\{\mu(v) : v \in \sigma\}$이면 $2^m \le c(\sigma) < 2^{m+1}$이다.
4. (번호는 집합을 정한다) $c(\sigma) = c(\tau)$이면 $\sigma = \tau$이다.
5. (번호의 크기와 포함) $\sigma \subseteq \tau$이거나 $\tau \subseteq \sigma$라 하자. 그러면 $c(\sigma) < c(\tau)$인 것은 정확히 $\sigma \subseteq \tau$이고 $\sigma \ne \tau$일 때이다. 따라서 $p \ge 0$이 정수이고 $\sigma_0, \dots, \sigma_p$가 $\mathbb{Z}$의 유한 부분집합이며 $0 \le i < p$인 모든 정수 $i$에서 $\sigma_i \subseteq \sigma_{i+1}$이고 $\sigma_i \ne \sigma_{i+1}$이면 $c(\sigma_0) < c(\sigma_1) < \dots < c(\sigma_p)$이다.
:::

:::english
Finite sets and "has $n$ elements" are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on its uniqueness. The powers $2^n$ for integers $n \ge 0$ ($2^0 = 1$) are as in the entry on powers of a real number, and the sum $\sum_{v \in \sigma}$ of real numbers is as in the entry on sums over a finite set. We write $\mathbb{Z}_{\ge 0}$ for the set of all integers $\ge 0$. The maximum $\max$ is as in the entry on maxima and minima of finite sets.

**The place of an integer.** For an integer $v$ put
$$
\mu(v) = \begin{cases} 2v & (v \ge 0) \\ -2v - 1 & (v < 0). \end{cases}
$$
If $v \ge 0$, then $\mu(v) \ge 0$, and if $v < 0$, then $v \le -1$ and hence $\mu(v) \ge 1$. So $\mu$ is a function from $\mathbb{Z}$ to $\mathbb{Z}_{\ge 0}$. The symbol $\mu$ is used only for defining and computing codes, and is different from the Möbius function of number theory and from the $\mu$ of a measure.

**The code of a set.** For a finite subset $\sigma$ of $\mathbb{Z}$,
$$
c(\sigma) = \sum_{v \in \sigma} 2^{\mu(v)}
$$
is called the **code** of $\sigma$. We have $c(\emptyset) = 0$.

The following hold, where $\sigma$, $\tau$ are finite subsets of $\mathbb{Z}$.

1. (Places) $\mu : \mathbb{Z} \to \mathbb{Z}_{\ge 0}$ is a bijection.
2. (Values of the code and inclusion)
   - (i) $c(\sigma)$ is an integer and $c(\sigma) \ge |\sigma|$. In particular, if $\sigma \ne \emptyset$, then $c(\sigma) \ge 1$. If $v \in \mathbb{Z}$, then $c(\{v\}) = 2^{\mu(v)}$.
   - (ii) If $\sigma \cap \tau = \emptyset$, then $c(\sigma \cup \tau) = c(\sigma) + c(\tau)$.
   - (iii) If $\sigma \subseteq \tau$, then $c(\sigma) \le c(\tau)$; if $\sigma \subseteq \tau$ and $\sigma \ne \tau$, then $c(\sigma) < c(\tau)$.
3. (The largest place) If $\sigma \ne \emptyset$ and $m = \max\{\mu(v) : v \in \sigma\}$, then $2^m \le c(\sigma) < 2^{m+1}$.
4. (The code determines the set) If $c(\sigma) = c(\tau)$, then $\sigma = \tau$.
5. (Size of codes and inclusion) Suppose that $\sigma \subseteq \tau$ or $\tau \subseteq \sigma$. Then $c(\sigma) < c(\tau)$ if and only if $\sigma \subseteq \tau$ and $\sigma \ne \tau$. Hence, if $p \ge 0$ is an integer, $\sigma_0, \dots, \sigma_p$ are finite subsets of $\mathbb{Z}$, and $\sigma_i \subseteq \sigma_{i+1}$ and $\sigma_i \ne \sigma_{i+1}$ for every integer $i$ with $0 \le i < p$, then $c(\sigma_0) < c(\sigma_1) < \dots < c(\sigma_p)$.
:::

## 직관

단체 복합체의 꼭짓점은 늘 정수입니다. 그래서 어떤 복합체의 단체들, 곧 정수의 유한집합들을 새 복합체의 꼭짓점으로 쓰려면 집합마다 정수로 된 이름표를 붙여야 합니다. 번호 $c(\sigma)$가 그 이름표입니다. 이름표에 바라는 것은 두 가지입니다. 서로 다른 집합의 이름표가 달라야 하고((4)), 집합에 원소를 더 넣으면 이름표도 커져야 합니다((2)의 (iii)). 뒤의 것이 있으면, 진부분집합으로 이어지는 집합들을 번호의 크기순으로 늘어놓을 때 저절로 포함의 순서가 됩니다((5)).

만드는 방법은 이진법입니다. $0$ 이상인 정수를 이진법으로 적을 때 $1$이 놓이는 자리들의 집합이 그 수를 정하듯이, 유한집합 $\sigma$를 "$\sigma$의 원소의 자리마다 $1$을 놓은 수"로 바꿉니다. 음수 자리는 없으므로 먼저 정수를 $0, -1, 1, -2, 2, \dots$의 차례로 $0, 1, 2, 3, 4, \dots$번 자리에 앉힙니다. 이것이 $\mu$입니다.

집합이 번호로 정해지는 까닭은 가장 큰 자리입니다. 가장 큰 자리 $m$에 놓인 $2^m$은 그보다 낮은 자리에 $1$을 모두 채운 수보다도 크므로, 번호만 보고 가장 큰 자리를 알 수 있고((3)), 그것을 떼어 내면 다음 자리를 알 수 있습니다.

번호의 크기가 포함을 말해 주는 것은 두 집합 가운데 하나가 다른 하나에 들어 있다는 것을 이미 알 때뿐입니다. 그렇지 않은 두 집합에서는 번호의 크기 비교에 포함에 관한 뜻이 없습니다(아래 반례).

## 증명

:::idea
(2)는 합을 부분집합과 나머지로 나누고 나머지의 항이 모두 $1$ 이상이라는 것을 쓴다. (3)은 가장 큰 자리의 항을 떼고 원소의 개수에 대한 귀납으로, (4)는 (3)으로 가장 큰 자리가 같다는 것을 알고 그 원소를 두 집합에서 함께 빼는 귀납으로 증명한다.
:::

:::hint
(3)의 위쪽 부등식은 $2^{m+1} = 2^m + 2^m$이고 나머지 집합의 가장 큰 자리가 $m - 1$ 이하라는 것에서 나옵니다.
:::

:::proof
"거듭제곱 (6)"처럼 쓴 것은 [[power-of-a-real-number|실수의 거듭제곱]]의 번호이고, "합 (5)"처럼 쓴 것은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이다. 먼저 (가) $n \ge 0$이 정수이면 $2^n$은 정수이고 $2^n \ge 1$이며, $0 \le n \le n'$인 정수 $n$, $n'$에서 $2^n \le 2^{n'}$이다. 앞의 둘은 거듭제곱 (7)과 (6)의 (iv)이고, 마지막은 거듭제곱 (2)의 (i)에 의해 $2^{n'} = 2^n \cdot 2^{n' - n}$이고 $2^{n' - n} \ge 1$, $2^n > 0$이라는 것과 [[order-properties-of-reals]]의 (4)의 (iii)에서 나온다. 정수의 부등식은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 유한집합의 부분집합은 [[subset-of-finite-set]]의 1에 의해 유한집합이다.

**(1)의 증명.** $v \ge 0$이면 $\mu(v) = 2v$는 짝수이고, $v < 0$이면 $\mu(v) = 2(-v - 1) + 1$은 홀수이다. $\mu(v) = \mu(w)$라 하자. [[even-and-odd]]에 의해 짝수이면서 홀수인 정수는 없으므로 $v$와 $w$는 둘 다 $0$ 이상이거나 둘 다 음수이고, 앞의 경우 $2v = 2w$에서, 뒤의 경우 $-2v - 1 = -2w - 1$에서 $v = w$이다. 따라서 $\mu$는 단사이다. $n \in \mathbb{Z}_{\ge 0}$이라 하자. $n = 2k$($k \in \mathbb{Z}$)이면 $k \ge 0$이고 $\mu(k) = n$이다. $n = 2k + 1$이면 $2k \ge -1$이므로 $k \ge 0$이고($k \le -1$이면 $2k \le -2$이다), $v = -k - 1 < 0$에서 $\mu(v) = 2k + 2 - 1 = n$이다. 모든 정수는 짝수이거나 홀수이므로 $\mu$는 전사이다.

**(2)의 증명.** (ii)는 합 (5)의 (i)이다. (i) $c(\{v\}) = 2^{\mu(v)}$는 합 (1)의 (iii)이다. (가)에 의해 모든 항이 $1$ 이상이므로 합 (4)의 (ii)와 (iv)에 의해 $c(\sigma) \ge \sum_{v \in \sigma} 1 = |\sigma|$이다. $\sigma \ne \emptyset$이면 [[finite-set]]의 (F2)에 의해 $|\sigma| \ne 0$이므로 $|\sigma| \ge 1$이다. $c(\sigma)$가 정수라는 것은 $|\sigma|$에 대한 [[mathematical-induction|귀납]]으로 보인다. $|\sigma| = 0$이면 $\sigma = \emptyset$이고 합 (1)의 (ii)에 의해 $c(\sigma) = 0$이다. $|\sigma| = n + 1$이면 $\sigma$의 원소 $v$에 대하여 [[adding-or-removing-an-element]]의 (b)에 의해 $|\sigma - \{v\}| = n$이고, (ii)에 의해 $c(\sigma) = c(\sigma - \{v\}) + 2^{\mu(v)}$는 귀납 가정과 (가)에 의해 두 정수의 합이다.

(iii) $\sigma \subseteq \tau$이면 $\tau$는 서로소인 $\sigma$와 $\tau - \sigma$의 합집합이므로 (ii)에 의해 $c(\tau) = c(\sigma) + c(\tau - \sigma)$이다. (i)에 의해 $c(\tau - \sigma) \ge 0$이므로 $c(\sigma) \le c(\tau)$이다. $\sigma \ne \tau$이면 $\tau - \sigma \ne \emptyset$이므로 (i)에 의해 $c(\tau - \sigma) \ge 1$이고 $c(\sigma) < c(\tau)$이다.

**(3)의 증명.** $\{\mu(v) : v \in \sigma\}$는 [[image-of-finite-set]]의 1에 의해 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값 $m$이 있고, $m = \mu(u)$인 $u \in \sigma$가 있다. $\{u\} \subseteq \sigma$이므로 (2)의 (iii)과 (i)에 의해 $2^m = c(\{u\}) \le c(\sigma)$이다.

위쪽 부등식은 $|\sigma| = n \ge 1$에 대한 귀납으로 보인다. $n = 1$이면 $\sigma = \{u\}$이고, 거듭제곱 (1)에 의해 $2^{m+1} = 2^m + 2^m > 2^m = c(\sigma)$이다. $n \ge 1$에서 성립한다고 하고 $|\sigma| = n + 1$이라 하자. $\rho = \sigma - \{u\}$는 원소를 $n$개 가지므로 공집합이 아니다. $\rho$의 가장 큰 자리를 $m'$이라 하면, $\rho$의 모든 원소 $v$에서 $\mu(v) \le m$이고 (1)에 의해 $\mu(v) \ne \mu(u) = m$이므로 $m' < m$, 곧 $m' + 1 \le m$이다. 귀납 가정과 (가)에 의해 $c(\rho) < 2^{m'+1} \le 2^m$이므로, (2)의 (ii)에 의해 $c(\sigma) = c(\rho) + 2^m < 2^m + 2^m = 2^{m+1}$이다.

**(4)의 증명.** $|\sigma| = n$에 대한 귀납으로, 모든 유한집합 $\tau \subseteq \mathbb{Z}$에 대하여 보인다. $n = 0$이면 $\sigma = \emptyset$이고 $c(\tau) = c(\sigma) = 0$이므로 (2)의 (i)에 의해 $\tau = \emptyset$이다. $n$에서 성립한다고 하고 $|\sigma| = n + 1$, $c(\sigma) = c(\tau)$라 하자. $c(\tau) = c(\sigma) \ge 1$이므로 $\tau \ne \emptyset$이다. $\sigma$, $\tau$의 가장 큰 자리를 각각 $m$, $m'$이라 하자. $m < m'$이면 (3)과 (가)에 의해 $c(\sigma) < 2^{m+1} \le 2^{m'} \le c(\tau)$이고, $m' < m$이면 두 집합을 바꾸어 $c(\tau) < c(\sigma)$이므로 어느 쪽도 가정과 어긋난다. 따라서 $m = m'$이다. (1)에 의해 $\mu(u) = m$인 정수 $u$는 하나뿐이고, 이 $u$가 $\sigma$에도 $\tau$에도 든다. (2)의 (ii)에 의해
$$
\begin{aligned}
c(\sigma - \{u\}) &= c(\sigma) - 2^m \\
&= c(\tau) - 2^m \\
&= c(\tau - \{u\})
\end{aligned}
$$
이고 $|\sigma - \{u\}| = n$이므로 귀납 가정에 의해 $\sigma - \{u\} = \tau - \{u\}$이다. 양쪽에 $u$를 더하면 $\sigma = \tau$이다.

**(5)의 증명.** $\sigma \subseteq \tau$이고 $\sigma \ne \tau$이면 (2)의 (iii)에 의해 $c(\sigma) < c(\tau)$이다. 거꾸로 $c(\sigma) < c(\tau)$라 하자. $\tau \subseteq \sigma$이면 (2)의 (iii)에 의해 $c(\tau) \le c(\sigma)$가 되어 어긋나므로, 가정에 의해 $\sigma \subseteq \tau$이다. 번호가 다르므로 $\sigma \ne \tau$이다. 마지막 문장은 앞 문장을 $\sigma_i$와 $\sigma_{i+1}$에 쓴 것이다. $p = 0$이면 부등식이 없다.
:::

## 예시와 반례

:::example[작은 집합의 번호]
$\mu(0) = 0$, $\mu(1) = 2$, $\mu(2) = 4$이므로 $c(\{0\}) = 2^0 = 1$, $c(\{1\}) = 2^2 = 4$, $c(\{2\}) = 2^4 = 16$입니다. (2)의 (ii)에 의해
$$
\begin{aligned}
c(\{0, 1\}) &= 1 + 4 = 5, \\
c(\{0, 2\}) &= 1 + 16 = 17, \\
c(\{1, 2\}) &= 4 + 16 = 20, \\
c(\{0, 1, 2\}) &= 1 + 4 + 16 = 21
\end{aligned}
$$
입니다. 진부분집합으로 이어지는 $\{1\}$, $\{1, 2\}$, $\{0, 1, 2\}$의 번호는 $4 < 20 < 21$입니다.
:::

:::example[음수가 든 집합의 번호]
$\mu(-1) = 1$이므로 $c(\{-1\}) = 2$이고 $c(\{-1, 1\}) = 2 + 4 = 6$입니다. $\{-1, 1\}$의 가장 큰 자리는 $m = 2$이고 $2^2 \le 6 < 2^3$이어서 (3)과 맞습니다. 거꾸로 번호 $6$에서 집합을 되찾으려면 $6 = 2^2 + 2^1$에서 자리 $2$와 $1$을 읽고, $\mu(v) = 2$인 $v = 1$과 $\mu(v) = 1$인 $v = -1$을 찾으면 됩니다.
:::

:::counterexample[원소의 합을 번호로 쓰기]
번호 대신 원소의 합 $\sum_{v \in \sigma} v$를 쓰면 $\{1, 2\}$와 $\{3\}$의 합이 둘 다 $3$이어서 서로 다른 집합을 구별하지 못합니다. 또 $\{0\} \subseteq \{-1, 0\}$이지만 합은 $0$과 $-1$이어서 포함의 순서도 지켜지지 않습니다.
:::

:::counterexample[포함 관계가 없는 두 집합의 번호]
$c(\{2\}) = 16 > 5 = c(\{0, 1\})$이지만 $\{0, 1\}$은 $\{2\}$의 부분집합이 아니고 $\{2\}$도 $\{0, 1\}$의 부분집합이 아닙니다. (5)에서 두 집합 가운데 하나가 다른 하나의 부분집합이라는 가정을 빼면 번호의 크기에서 포함이 나오지 않습니다. 원소가 많은 집합의 번호가 더 크다는 것도 이 두 집합에서 어긋납니다.
:::

## 확인 질문

:::check[번호에서 집합 되찾기]
$c(\sigma) = 24$인 유한집합 $\sigma \subseteq \mathbb{Z}$는 무엇입니까?

---

$24 = 2^4 + 2^3$이므로 자리가 $4$와 $3$인 정수를 찾습니다. $\mu(2) = 4$이고 $\mu(-2) = 4 - 1 = 3$이므로 $c(\{-2, 2\}) = 8 + 16 = 24$입니다. (4)에 의해 번호가 $24$인 유한집합은 하나뿐이므로 $\sigma = \{-2, 2\}$입니다.
:::

:::check[음수를 다루지 않을 때의 문제]
$\mu(v)$ 대신 $v$를 그대로 써서 $\sum_{v \in \sigma} 2^v$를 번호로 삼으면 $0$ 이상인 정수의 유한집합에서는 무엇이 달라지고, 음수가 든 집합에서는 무엇이 문제입니까?

---

$0$ 이상인 정수의 유한집합에서는 같은 증명이 그대로 통합니다. 자리를 $\mu(v)$ 대신 $v$로 읽으면 자리를 정하는 함수가 여전히 단사이고 값이 $0$ 이상이기 때문입니다. $v < 0$이면 $2^v$는 이 항목이 쓰는 거듭제곱(지수가 $0$ 이상인 정수)으로 정해지지 않고, 역수로 읽어 $2^{-1} = 1/2$로 두더라도 정수가 아니어서 단체 복합체의 꼭짓점으로 쓸 수 없습니다.
:::

---
title: 나누어 묶은 확률변수의 독립
title_en: Independence of Functions of Disjoint Groups of Variables
aliases: [서로소인 묶음의 함수의 독립, 묶음 보조정리, grouping lemma, disjoint blocks of independent random variables]
kind: lemma
field: probability
msc: ["60E05", "60C05"]
level: undergrad
summary: "서로 독립인 X₁, …, Xₙ 의 번호를 겹치지 않는 묶음으로 나누고 묶음마다 그 안의 것들만으로 정해지는 함수를 만들면, 그 함수들도 서로 독립이다. 묶음이 전체를 덮지 않아도 되고 공집합이어도 된다. 또 X₁, …, Xₙ 과 같은 결합분포를 갖는 함수들과, 정해 준 분포를 따르는 새 함수들을 한 이산 확률공간 위에 모두 서로 독립이게 만들 수 있다."
requires: [set, subset, set-operations, function, injective-surjective-bijective, mathematical-induction, real-number-arithmetic, finite-sum-of-reals, finite-product-of-reals, operations-on-countable-sets, discrete-probability-space, mutually-independent-events, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, 정리 1 의 증명 (p.3–4)"
    checked: original
    note: "출처는 X₁, X₂, … 과 독립인 표준정규확률변수 Y₁, Y₂, … 를 두고('independent from X_1, X_2, …', p.3), 앞쪽의 X 와 뒤쪽의 Y 를 섞은 합 S_{n,i} 와 X_i 가 독립이라는 것을 'S_{n,i} and X_i are independent' 라고만 적는다(p.4). 이 항목의 (2)가 그 독립의 까닭이고, (5)가 그런 X 와 Y 를 한 확률공간 위에 두는 일이다. 다만 이 항목의 Y 는 이산 확률공간이 주는 분포를 따르는 것뿐이고 표준정규확률변수는 들지 않는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 Discrete Conditional Probability, Definition 4.4 (p.143), 연습문제 7 (p.151), 47 (p.158); 4.2절 Continuous Conditional Probability, Theorem 4.3 과 그 앞 문단 (p.167); 7.1절 Sums of Discrete Random Variables, Definition 7.1 뒤 문단 (p.286)"
    checked: original
    note: "4.1절 연습문제 47 은 독립인 X₁, X₂ 에서 φ₁(X₁), φ₂(X₂) 가 독립임을 보이게 하고, Theorem 4.3 은 서로 독립인 연속 확률변수 X₁, …, Xₙ 에서 φ₁(X₁), …, φₙ(Xₙ) 이 서로 독립임을 증명 없이 적으며 앞 문단에서 이산일 때도 성립한다고 밝힌다. 둘 다 묶음마다 변수가 하나인 경우이다. 7.1절은 Sₙ = Sₙ₋₁ + Xₙ 으로 놓고 분포를 귀납으로 구하는데, 거기서 쓰이는 Sₙ₋₁ 과 Xₙ 의 독립은 앞의 n − 1개를 묶은 경우이다. 반례 '쌍마다 독립만으로는 묶을 수 없는 예' 는 4.1절 연습문제 7 과 같은 발상이다. 그 문제는 동전을 두 번 던져 두 결과가 같은 사건 C 가 A, B 와는 저마다 독립이지만 A ∩ B 와는 독립이 아님을 보이게 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 분포 $m_X$, 분포를 따른다, 같은 분포를 갖는다, 합성 $f(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $\operatorname{Seq}(W, \dots, W)$와 결합 함수 $\vec{X}$는 [[joint-distribution|결합분포와 주변분포]]의 것이고, 독립과 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. $n$을 자연수, $W$를 집합이라 하고 $F = \operatorname{Seq}(W, \dots, W)$, 곧 $\{1, \dots, n\}$에서 $W$로의 함수 전체의 집합으로 둔다. $(\Omega, m)$은 이산 확률공간이고, $1 \le i \le n$인 정수 $i$마다 $X_i : \Omega \to W$는 함수이며, $\vec{X} : \Omega \to F$는 그 결합 함수이다. 곧 $\vec{X}(\omega)(i) = X_i(\omega)$이다.

**좌표로 정해지는 함수.** $V$를 집합, $I$를 $\{1, \dots, n\}$의 부분집합이라 하자. 함수 $f : F \to V$가 **$I$의 좌표로 정해진다**(depends only on the coordinates in $I$)는 것은 정확히, 모든 $i \in I$에서 $g(i) = g'(i)$인 모든 $g$, $g' \in F$에서 $f(g) = f(g')$일 때이다.

다음이 성립한다. 아래에서 $V$, $V'$은 집합이고 $I$, $J$는 $\{1, \dots, n\}$의 부분집합이다.

1. (좌표로 정해지는 함수의 예)
   - (i) $i \in I$이고 $u : W \to V$가 함수이면, $g$에서의 값이 $u(g(i))$인 함수는 $I$의 좌표로 정해진다.
   - (ii) $f$가 $I$의 좌표로 정해지고 $I \subseteq J$이면 $f$는 $J$의 좌표로도 정해진다. 모든 함수 $f : F \to V$는 $\{1, \dots, n\}$의 좌표로 정해진다. $f$가 $\emptyset$의 좌표로 정해지는 것은 정확히 $f$가 상수함수일 때이다.
   - (iii) $W = \mathbb{R}$이고 $c_1, \dots, c_n$이 실수이며 $i \notin I$인 모든 $i$에서 $c_i = 0$이면, $g$에서의 값이 $\sum_{i=1}^{n} c_i\,g(i)$인 함수 $F \to \mathbb{R}$는 $I$의 좌표로 정해진다.
   - (iv) $f : F \to V$가 $I$의 좌표로 정해지고 $u : V \to V'$이 함수이면 $u \circ f$도 $I$의 좌표로 정해진다. $f$, $f' : F \to \mathbb{R}$가 $I$의 좌표로 정해지면, $g$에서의 값이 $f(g) + f'(g)$, $f(g)\,f'(g)$인 함수도 그렇다.
2. (묶음의 독립) $X_1, \dots, X_n$이 서로 독립이라 하자. $r$가 자연수이고, $1 \le s \le r$인 정수 $s$마다 $I_s \subseteq \{1, \dots, n\}$이며, $s \ne t$이면 $I_s \cap I_t = \emptyset$이라 하자. $1 \le s \le r$마다 함수 $f_s : F \to V$가 $I_s$의 좌표로 정해지면, $f_1(\vec{X}), \dots, f_r(\vec{X})$는 서로 독립이다. $I_1, \dots, I_r$의 합집합이 $\{1, \dots, n\}$이 아니어도 되고, $I_s$가 공집합이어도 된다.
3. (공역이 다른 두 함수) $X_1, \dots, X_n$이 서로 독립이고 $I \cap J = \emptyset$이라 하자. $f : F \to V$가 $I$의 좌표로, $f' : F \to V'$이 $J$의 좌표로 정해지면 $f(\vec{X})$와 $f'(\vec{X})$는 독립이다.
4. (골라서 다른 차례로 늘어놓기) $X_1, \dots, X_n$이 서로 독립이고 $k$가 자연수이며 $\sigma : \{1, \dots, k\} \to \{1, \dots, n\}$이 단사이면, $X_{\sigma(1)}, \dots, X_{\sigma(k)}$는 서로 독립이다.
5. (한 확률공간으로 옮기며 덧붙이기) $X_1, \dots, X_n$이 서로 독립이라 하자. $l$이 자연수이고, $1 \le j \le l$인 정수 $j$마다 $T_j \subseteq W$이고 $(T_j, \mu_j)$가 이산 확률공간이라 하자. 그러면 이산 확률공간 $(\widetilde{\Omega}, \widetilde{m})$과 함수 $\widetilde{X}_1, \dots, \widetilde{X}_n, Y_1, \dots, Y_l : \widetilde{\Omega} \to W$가 있어 다음이 성립한다.
   - (i) 길이 $n + l$인 열 $\widetilde{X}_1, \dots, \widetilde{X}_n, Y_1, \dots, Y_l$은 서로 독립이다.
   - (ii) $1 \le i \le n$이면 $\widetilde{X}_i$와 $X_i$는 같은 분포를 갖고, $1 \le j \le l$이면 $Y_j$는 $(T_j, \mu_j)$를 따른다.
   - (iii) $\widetilde{X}_1, \dots, \widetilde{X}_n$의 결합 함수를 $\vec{\widetilde{X}}$라 하면 $\vec{\widetilde{X}}$와 $\vec{X}$는 같은 분포를 갖는다. 따라서 모든 함수 $f : F \to V$에서 $f(\vec{\widetilde{X}})$와 $f(\vec{X})$는 같은 분포를 갖는다.
:::

:::english
Discrete probability spaces are those of the entry on discrete probability spaces; the distribution $m_X$, following a distribution, having the same distribution, and the composition $f(X)$ are those of the entry on random variables and their distributions. $\operatorname{Seq}(W, \dots, W)$ and the joint function $\vec{X}$ are those of the entry on joint distributions, and independence and mutual independence are those of the entry on independent random variables. Let $n$ be a natural number and $W$ a set, and put $F = \operatorname{Seq}(W, \dots, W)$, the set of all functions from $\{1, \dots, n\}$ to $W$. Let $(\Omega, m)$ be a discrete probability space, for each integer $i$ with $1 \le i \le n$ let $X_i : \Omega \to W$ be a function, and let $\vec{X} : \Omega \to F$ be their joint function, so that $\vec{X}(\omega)(i) = X_i(\omega)$.

**Functions determined by coordinates.** Let $V$ be a set and $I$ a subset of $\{1, \dots, n\}$. A function $f : F \to V$ **depends only on the coordinates in $I$** if and only if $f(g) = f(g')$ for all $g$, $g' \in F$ with $g(i) = g'(i)$ for every $i \in I$.

The following hold, where $V$, $V'$ are sets and $I$, $J$ are subsets of $\{1, \dots, n\}$.

1. (Examples of functions determined by coordinates)
   - (i) If $i \in I$ and $u : W \to V$ is a function, then the function with value $u(g(i))$ at $g$ depends only on the coordinates in $I$.
   - (ii) If $f$ depends only on the coordinates in $I$ and $I \subseteq J$, then $f$ also depends only on the coordinates in $J$. Every function $f : F \to V$ depends only on the coordinates in $\{1, \dots, n\}$. A function $f$ depends only on the coordinates in $\emptyset$ if and only if $f$ is constant.
   - (iii) If $W = \mathbb{R}$, $c_1, \dots, c_n$ are real numbers and $c_i = 0$ for every $i \notin I$, then the function $F \to \mathbb{R}$ with value $\sum_{i=1}^{n} c_i\,g(i)$ at $g$ depends only on the coordinates in $I$.
   - (iv) If $f : F \to V$ depends only on the coordinates in $I$ and $u : V \to V'$ is a function, then so does $u \circ f$. If $f$, $f' : F \to \mathbb{R}$ depend only on the coordinates in $I$, then so do the functions with values $f(g) + f'(g)$ and $f(g)\,f'(g)$ at $g$.
2. (Independence of groups) Let $X_1, \dots, X_n$ be mutually independent. Let $r$ be a natural number, for each integer $s$ with $1 \le s \le r$ let $I_s \subseteq \{1, \dots, n\}$, and suppose $I_s \cap I_t = \emptyset$ whenever $s \ne t$. If for each $s$ with $1 \le s \le r$ the function $f_s : F \to V$ depends only on the coordinates in $I_s$, then $f_1(\vec{X}), \dots, f_r(\vec{X})$ are mutually independent. The union of $I_1, \dots, I_r$ need not be $\{1, \dots, n\}$, and an $I_s$ may be empty.
3. (Two functions with different codomains) Let $X_1, \dots, X_n$ be mutually independent and $I \cap J = \emptyset$. If $f : F \to V$ depends only on the coordinates in $I$ and $f' : F \to V'$ only on those in $J$, then $f(\vec{X})$ and $f'(\vec{X})$ are independent.
4. (Choosing and reordering) If $X_1, \dots, X_n$ are mutually independent, $k$ is a natural number and $\sigma : \{1, \dots, k\} \to \{1, \dots, n\}$ is injective, then $X_{\sigma(1)}, \dots, X_{\sigma(k)}$ are mutually independent.
5. (Moving to one probability space and adding new variables) Let $X_1, \dots, X_n$ be mutually independent. Let $l$ be a natural number, and for each integer $j$ with $1 \le j \le l$ let $T_j \subseteq W$ and let $(T_j, \mu_j)$ be a discrete probability space. Then there are a discrete probability space $(\widetilde{\Omega}, \widetilde{m})$ and functions $\widetilde{X}_1, \dots, \widetilde{X}_n, Y_1, \dots, Y_l : \widetilde{\Omega} \to W$ such that the following hold.
   - (i) The sequence $\widetilde{X}_1, \dots, \widetilde{X}_n, Y_1, \dots, Y_l$ of length $n + l$ is mutually independent.
   - (ii) If $1 \le i \le n$, then $\widetilde{X}_i$ and $X_i$ have the same distribution, and if $1 \le j \le l$, then $Y_j$ follows $(T_j, \mu_j)$.
   - (iii) Let $\vec{\widetilde{X}}$ be the joint function of $\widetilde{X}_1, \dots, \widetilde{X}_n$. Then $\vec{\widetilde{X}}$ and $\vec{X}$ have the same distribution. Hence $f(\vec{\widetilde{X}})$ and $f(\vec{X})$ have the same distribution for every function $f : F \to V$.
:::

## 직관

서로 독립인 $X_1, \dots, X_n$을 몇 사람에게 겹치지 않게 나누어 주었다고 합시다. 저마다 받은 것만 보고 무엇인가를 계산하면, 한 사람의 계산 결과는 다른 사람의 결과에 대해 아무것도 알려 주지 않습니다. (2)가 이 말입니다. "받은 것만 보고 계산한다"를 정확히 적은 것이 "$I$의 좌표로 정해진다"입니다. $I$ 밖의 좌표를 아무리 바꾸어도 값이 바뀌지 않는다는 뜻입니다.

이런 말이 필요한 까닭은 묶음이 번호의 앞쪽과 뒤쪽처럼 가지런하지 않을 수 있기 때문입니다. 합에서 가운데 항 하나를 떼어 내면 남은 묶음은 그 항의 앞과 뒤에 흩어져 있습니다. 좌표로 정해지는 함수로 말하면 번호를 다시 매기지 않고도 (1)만 확인하면 됩니다.

(5)는 다른 필요에 답합니다. 이산 확률공간 $\Omega$ 하나가 주어졌을 때 그 위에 새 확률변수를 독립으로 덧붙일 자리가 없을 수 있습니다. 예컨대 $\Omega$의 원소가 하나뿐이면 그 위의 함수는 모두 상수입니다. 그래서 분포만 그대로 두고 더 큰 확률공간으로 옮깁니다. 확률과 기댓값은 분포로 정해지므로, 분포에 관한 부등식을 보일 때는 옮긴 뒤의 것으로 계산해도 됩니다.

## 증명

:::idea
묶음 $I_s$ 밖의 좌표를 정해 둔 원소 $w_0$로 바꾼 함수 $\widetilde{X}_s$를 만든다. $f_s$의 값은 달라지지 않고, $\widetilde{X}_1, \dots, \widetilde{X}_r$의 독립은 곱을 두 가지 순서로 계산해 직접 확인한다. (5)는 곱 확률공간의 좌표 함수로 만든다.
:::

:::hint
$r$개의 묶음마다 확률을 $n$개의 인수의 곱으로 쓰되, 묶음에 없는 번호의 인수는 $1$로 두세요. 그러면 $r$행 $n$열의 표가 생깁니다. 행마다 곱한 것과 열마다 곱한 것을 비교해 보세요.
:::

:::proof
$\Omega$는 공집합이 아니므로([[discrete-probability-space|이산 확률공간]]에서 $m$의 합이 $1$이다) $W$도 공집합이 아니다.

**1의 증명.** (i) $g$, $g'$이 $I$의 모든 원소에서 같으면 $g(i) = g'(i)$이므로 $u(g(i)) = u(g'(i))$이다.

(ii) $g$, $g'$이 $J$의 모든 원소에서 같으면 $I$의 모든 원소에서도 같다. $g$, $g'$이 $\{1, \dots, n\}$의 모든 원소에서 같으면 $g = g'$이다. $I = \emptyset$이면 "모든 $i \in I$에서 $g(i) = g'(i)$"는 모든 $g$, $g'$에서 참이므로, $f$가 $\emptyset$의 좌표로 정해지는 것은 정확히 모든 $g$, $g' \in F$에서 $f(g) = f(g')$일 때이다. $F$는 공집합이 아니므로 이것은 $f$가 상수함수라는 말이다.

(iii) $g$, $g'$이 $I$의 모든 원소에서 같다고 하자. $i \in I$이면 $c_i\,g(i) = c_i\,g'(i)$이고, $i \notin I$이면 둘 다 $0$이다. 두 합은 항이 모두 같다.

(iv) $f(g) = f(g')$이고 $f'(g) = f'(g')$이면 $u(f(g)) = u(f(g'))$이고, 합과 곱도 같다.

**표의 곱.** $r$, $n$이 자연수이고 $1 \le s \le r$, $1 \le i \le n$마다 실수 $c_{s,i}$가 정해져 있다고 하자. $s$마다 $a_s$를 $i$번째 항이 $c_{s,i}$인 길이 $n$인 열의 곱, $i$마다 $d_i$를 $s$번째 항이 $c_{s,i}$인 길이 $r$인 열의 곱이라 하면
$$
a_1 \cdots a_r = d_1 \cdots d_n
$$
이다. 이것을 $r$에 대한 귀납법으로 보인다. $r = 1$이면 $d_i = c_{1,i}$이므로 양변이 $a_1$이다. $r$에서 성립한다고 하고 $r + 1$행인 표를 생각하자. 처음 $r$행의 $i$열의 곱을 $d_i'$이라 하면 [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 $d_i = d_i'\,c_{r+1,i}$이므로, 그 항목의 (3)에 의해 $d_1 \cdots d_n = (d_1' \cdots d_n')\,a_{r+1}$이다. 귀납 가정에 의해 이것은 $(a_1 \cdots a_r)\,a_{r+1} = a_1 \cdots a_{r+1}$이다.

**2의 증명.** $W$의 원소 $w_0$를 하나 잡는다. $1 \le s \le r$마다 함수 $\widetilde{X}_s : \Omega \to F$를 $i \in I_s$이면 $\widetilde{X}_s(\omega)(i) = X_i(\omega)$, $i \notin I_s$이면 $\widetilde{X}_s(\omega)(i) = w_0$로 정한다. 모든 $i \in I_s$에서 $\widetilde{X}_s(\omega)(i) = \vec{X}(\omega)(i)$이고 $f_s$는 $I_s$의 좌표로 정해지므로 $f_s(\widetilde{X}_s) = f_s(\vec{X})$이다.

$\widetilde{X}_1, \dots, \widetilde{X}_r$가 서로 독립임을 보이자. $g_1, \dots, g_r \in F$라 하자. 보일 것은 $P(\widetilde{X}_1 = g_1, \dots, \widetilde{X}_r = g_r)$가 $s$번째 항이 $P(\widetilde{X}_s = g_s)$인 열의 곱과 같다는 것이다.

어떤 $s$와 어떤 $i \notin I_s$에서 $g_s(i) \ne w_0$이면 $\{\widetilde{X}_s = g_s\} = \emptyset$이다. 그러면 왼쪽은 $0$이고, 오른쪽도 $s$번째 항이 $0$이므로 실수의 유한 곱의 (5)에 의해 $0$이다.

그렇지 않으면 모든 $s$와 모든 $i \notin I_s$에서 $g_s(i) = w_0$이다. $i \in I_s$이면 $c_{s,i} = P(X_i = g_s(i))$, $i \notin I_s$이면 $c_{s,i} = 1$로 두고, 이 표의 행의 곱을 $a_s$, 열의 곱을 $d_i$라 하자.

- $\{\widetilde{X}_s = g_s\}$는 모든 $i \in I_s$에서 $X_i(\omega) = g_s(i)$인 $\omega$ 전체의 집합이다. $i \in I_s$이면 $B_i = \{g_s(i)\}$, $i \notin I_s$이면 $B_i = W$로 두면 이것은 $\{X_1 \in B_1\}, \dots, \{X_n \in B_n\}$의 교집합이고 $P(X_i \in B_i) = c_{s,i}$이다. [[independent-random-variables|독립인 확률변수]]의 (3)에 의해 $P(\widetilde{X}_s = g_s) = a_s$이다.
- 모든 $s$에서 $\widetilde{X}_s(\omega) = g_s$인 것은 정확히, 모든 $s$와 모든 $i \in I_s$에서 $X_i(\omega) = g_s(i)$일 때이다. $i$마다 $i \in I_s$인 $s$는 많아야 하나이다. 그런 $s$가 있으면 $B_i' = \{g_s(i)\}$, 없으면 $B_i' = W$로 두자. $i$열에서 그 $s$가 아닌 항은 모두 $1$이므로 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (1)에 의해 두 경우 모두 $P(X_i \in B_i') = d_i$이다. 다시 독립인 확률변수의 (3)에 의해 $P(\widetilde{X}_1 = g_1, \dots, \widetilde{X}_r = g_r) = d_1 \cdots d_n$이다.

표의 곱에 의해 $a_1 \cdots a_r = d_1 \cdots d_n$이므로 두 수는 같다. 따라서 $\widetilde{X}_1, \dots, \widetilde{X}_r$는 서로 독립이고, 독립인 확률변수의 (4)의 (ii)에 의해 $f_1(\widetilde{X}_1), \dots, f_r(\widetilde{X}_r)$, 곧 $f_1(\vec{X}), \dots, f_r(\vec{X})$도 서로 독립이다.

**3의 증명.** $f$와 $f'$을 공역이 $V \cup V'$인 함수로 읽어도 좌표로 정해진다는 것은 그대로이다. $r = 2$, $I_1 = I$, $I_2 = J$로 (2)를 쓰면 두 함수는 서로 독립이고, 독립인 확률변수의 (1)의 (iii)에 의해 독립이다. 독립의 정의의 등식은 $V \cup V'$의 모든 두 원소에서 성립하므로 $V$의 원소와 $V'$의 원소에서도 성립한다.

**4의 증명.** $1 \le s \le k$마다 $I_s = \{\sigma(s)\}$, $f_s(g) = g(\sigma(s))$로 두자. $\sigma$가 단사이므로 $s \ne t$이면 $I_s \cap I_t = \emptyset$이고, (1)의 (i)에 의해 $f_s$는 $I_s$의 좌표로 정해진다. $f_s(\vec{X}) = X_{\sigma(s)}$이므로 (2)가 결론이다.

**5의 증명.** $1 \le i \le n$이면 $\Omega_i = X_i(\Omega)$, $m_i = m_{X_i}$로, $1 \le j \le l$이면 $\Omega_{n+j} = T_j$, $m_{n+j} = \mu_j$로 두자. 모두 $W$의 부분집합 위의 이산 확률공간이다(확률변수와 그 분포의 (2)). $(\widetilde{\Omega}, \widetilde{m})$을 이 $n + l$개의 곱 확률공간이라 하고, $\widetilde{X}_i$를 $i$번째 좌표 함수, $Y_j$를 $n + j$번째 좌표 함수라 하자. 독립인 확률변수의 (6)의 (i)에 의해 이 $n + l$개는 서로 독립이고, $\widetilde{X}_i$는 $(X_i(\Omega), m_{X_i})$를, $Y_j$는 $(T_j, \mu_j)$를 따른다. $X_i$도 $(X_i(\Omega), m_{X_i})$를 따르므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)에 의해 $\widetilde{X}_i$와 $X_i$는 같은 분포를 갖는다. 이로써 (i)과 (ii)를 얻는다.

(iii) 독립인 확률변수의 (4)의 (i)에 의해 $\widetilde{X}_1, \dots, \widetilde{X}_n$은 서로 독립이다. $X_1, \dots, X_n$도 서로 독립이고, $\widetilde{X}_i$와 $X_i$는 모두 $(X_i(\Omega), m_{X_i})$를 따른다. 독립인 확률변수의 (6)의 (ii)에 의해 $\vec{\widetilde{X}}$와 $\vec{X}$는 모두 $(X_1(\Omega), m_{X_1}), \dots, (X_n(\Omega), m_{X_n})$의 곱 확률공간을 따르므로, 확률변수와 그 분포의 (5)의 (ii)에 의해 같은 분포를 갖는다. 끝 문장은 그 항목의 (6)이다.
:::

## 예시와 반례

:::example[합에서 가운데 항 하나를 떼어 내기]
$W = \mathbb{R}$이고 $X_1, X_2, X_3, X_4$가 서로 독립인 확률변수라 합시다. $I = \{1, 3, 4\}$, $J = \{2\}$는 서로소이고, $f(g) = g(1) + g(3) + g(4)$는 (1)의 (iii)에 의해 $I$의 좌표로, $f'(g) = g(2)$는 (1)의 (i)에 의해 $J$의 좌표로 정해집니다. (3)에 의해 $X_1 + X_3 + X_4$와 $X_2$는 독립입니다. [[independent-random-variables|독립인 확률변수]]의 (5)는 마지막 하나를 떼어 낼 때의 말이므로 이 경우에 바로 쓸 수 없지만, 여기서는 떼어 내는 자리가 어디든 상관없습니다.
:::

:::example[동전 하나의 확률공간에 새 동전을 덧붙이기]
$\Omega = \{0, 1\}$ 위의 균등 확률공간에서 $X_1(\omega) = \omega$라 합시다. $\Omega$ 위의 함수 $Y$는 $X_1$의 값으로 정해지므로, $Y$가 값 $0$과 $1$을 확률 $1/2$씩 가지면서 $X_1$과 독립일 수는 없습니다. (5)를 $n = l = 1$, $W = \{0, 1\}$, $T_1 = \{0, 1\}$, $\mu_1$을 균등 분포로 하여 쓰면 $\widetilde{\Omega}$는 길이가 $2$인 $0$과 $1$의 열 넷으로 이루어지고, $\widetilde{X}_1$은 첫째 항, $Y_1$은 둘째 항입니다. $\widetilde{X}_1$의 분포는 $X_1$의 분포와 같고, 이제 $\widetilde{X}_1$과 독립인 $Y_1$이 있습니다.
:::

:::counterexample[묶음이 겹치면 독립이 깨질 수 있다]
$X_1, X_2, X_3$이 서로 독립이고 저마다 $1$과 $-1$을 확률 $1/2$씩 갖는다고 합시다. $X_1 + X_2$와 $X_2 + X_3$은 번호 $2$를 함께 씁니다. $P(X_1 + X_2 = 2) = P(X_2 + X_3 = 2) = 1/4$이지만, 둘이 모두 $2$인 것은 세 값이 모두 $1$일 때이므로 그 확률은 $1/8$입니다. $1/8 \ne 1/16$이므로 둘은 독립이 아닙니다.
:::

:::counterexample[쌍마다 독립만으로는 묶을 수 없는 예]
위의 $X_1$, $X_2$에 대하여 $Z = X_1X_2$로 두면 $X_1$, $X_2$, $Z$는 쌍마다 독립입니다. 실제로 $a$, $b$가 $1$이나 $-1$이면 $X_1 = a$이고 $Z = b$인 것은 $X_1 = a$이고 $X_2 = ab$인 것과 같아서 확률이 $1/4$입니다. 그러나 묶음 $\{1, 2\}$에서 만든 $X_1X_2$와 묶음 $\{3\}$의 $Z$는 같은 함수이므로 독립이 아닙니다($P(X_1X_2 = 1, Z = 1) = 1/2 \ne 1/4$). (2)의 가정이 서로 독립이어야 하는 까닭입니다.
:::

## 확인 질문

:::check[묶음이 겹치면 언제나 독립이 아닌가?]
그렇지 않습니다. 첫 반례의 $X_1, X_2, X_3$에서 $X_1X_2$와 $X_2X_3$은 번호 $2$를 함께 쓰지만 독립입니다. 둘이 모두 $1$인 것은 세 값이 모두 같을 때이므로 확률이 $2/8 = 1/4$이고, $P(X_1X_2 = 1) = P(X_2X_3 = 1) = 1/2$이므로 곱과 같습니다. 나머지 세 경우의 확률도 모두 $1/4$입니다. (2)는 묶음이 겹치지 않으면 독립이라고만 말합니다.
:::

:::check[공집합인 묶음의 함수는 무엇과 독립인가?]
$I_s = \emptyset$이면 $f_s$는 상수함수이고 $f_s(\vec{X})$도 상수함수입니다. (3)에서 $I = \emptyset$으로 두면 아무 $J$나 $I$와 서로소이므로, 상수함수는 $\vec{X}$로 만든 모든 함수와 독립입니다. 합에서 항이 하나뿐일 때($n = 1$) 그 항을 떼어 내고 남은 빈 합 $0$이 이런 경우입니다.
:::

---
title: 덧셈 에너지
title_en: Additive Energy
aliases: [가법 에너지, 곱셈 에너지, 곱셈집합, additive energy, multiplicative energy, additive quadruples]
kind: definition
field: combinatorics
msc: ["11B30", "11B13"]
level: undergrad
summary: 아벨군의 두 유한집합 A, B 에서 고른 네 원소가 a + b = a′ + b′ 을 만족하는 순서 있는 묶음의 개수를 덧셈 에너지라 한다. 합과 차를 나타내는 방법의 수로 이 개수를 쓰고, 가장 작은 값과 가장 큰 값, 그 값을 갖는 집합, 1 부터 n 까지의 정수에서의 값을 구한다.
requires: [group, finite-set, number-groups, sumset, product-of-subsets-of-a-group, group-homomorphism, subgroup, left-coset, stabilizer-of-a-set, double-counting, counting-by-fibres, sum-over-a-finite-set, subset-of-finite-set, image-of-finite-set, sum-of-integers-and-squares]
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/Energy.lean:47–57 (mulEnergy, addEnergy), 79–94, 120–138, 167–171, 178–197"
    checked: original
    note: "정의는 네 원소의 묶음의 개수로 같다. 79–94줄이 (2)의 (iv)와 (3)의 (i)의 아래쪽 부등식, 126–138줄이 (1)의 (ii), 168줄이 (2)의 (i)의 첫째 등식의 형식 증명이다. 확인 질문 'ℤ₇ 전체를 A 로 하고 원소가 3개인 집합을 B 로 하면 덧셈 에너지는 얼마인가요?'는 179–197줄의 등식(한쪽이 군 전체일 때의 에너지)과 같은 발상이다."
  - ref: solymosi-multiplicative-energy
    loc: "2.1절, p. 3 (E(A) 의 정의); 2.2절, 식 (1), p. 3; 2.3절, p. 5 (E(A, B))"
    checked: original
    note: "출처는 실수의 유한집합 A 의 곱셈 에너지를, (a, b) = (λc, λd) 인 실수 λ 가 있는 네 원소의 묶음의 개수로 정한다. 양수의 집합에서는 ad = bc 와 같은 조건이고, 글자를 바꾸면 이 항목의 곱셈 에너지이다. 식 (1)은 E(A) 를 x 마다 |xA ∩ A|² 을 더한 것으로 다시 세는데, (1)의 (iii)처럼 교집합의 크기의 제곱을 더하는 셈을 곱셈에 대하여 쓴 것이다."
  - ref: zhang-roth-type-theorems
    loc: "4.1.3. Density Increment Strategy, p. 9 (E(A, A) 의 정의)"
    checked: original
    note: "유한한 군의 집합 하나에 대한 같은 정의이다."
  - ref: green-finite-field-models
    loc: "3. Uniformity, Lemma 3.2 앞의 문단, p. 4"
    checked: original
    note: "유한체 위의 벡터공간의 부분집합 A 에서 a₁ + a₂ = a₃ + a₄ 인 네 원소의 묶음을 additive quadruple 이라 하고 그 개수를 M(A) 로 쓴다. A = B 인 경우의 같은 정의이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $A$, $B$가 $G$의 [[finite-set|유한]] 부분집합이라 하자. 공집합이어도 된다. $A + B$, $-B$, 평행이동 $x + A$는 [[sumset|덧셈집합]]의 것이고, 유한집합 위의 합 $\sum_{s \in S}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**표현의 수.** $s \in G$에 대하여
$$
\begin{aligned}
&r_{A,B}(s) \\
&\quad = |\{(a, b) \in A \times B : a + b = s\}|
\end{aligned}
$$
로 정하고 $A + B$에서 $s$의 **표현의 수**라 한다. $b$에 $-b$를 대응시키면 $B$와 $-B$의 원소가 하나씩 짝지어지므로, $r_{A,-B}(s)$는 $a - b = s$인 쌍 $(a, b) \in A \times B$의 개수이다.

**덧셈 에너지.** $a, a' \in A$이고 $b, b' \in B$이며
$$
a + b = a' + b'
$$
인 순서 있는 네 원소의 묶음 $(a, a', b, b')$ 전체의 개수를 $A$와 $B$의 **덧셈 에너지**(additive energy)라 하고 $E_{+}(A, B)$로 쓴다.

**곱셈 에너지.** 곱셈 표기로 쓰는 아벨군 $M$의 유한 부분집합 $A$, $B$에서는 위의 정의를 곱셈으로 읽는다. 곧 $ab = a'b'$인 묶음의 개수를 **곱셈 에너지**(multiplicative energy)라 하고 $E_{\times}(A, B)$로 쓴다. 이때 덧셈집합의 자리에 오는 것은 [[product-of-subsets-of-a-group|부분집합의 곱]] $\{ab : a \in A,\ b \in B\}$이다. 이 집합을 **곱셈집합**(product set)이라 하고 $A \cdot B$로 쓴다. $-B$의 자리에는 $\{b^{-1} : b \in B\}$가 온다. 특히 $0$이 아닌 실수의 유한집합에서는 $M$을 [[number-groups|수로 이루어진 군]]의 (3)의 군 $\mathbb{R} - \{0\}$으로 한다. 덧셈 에너지에 관한 아래의 (1)–(3)은 곱셈으로 읽어 곱셈 에너지에도 쓴다.

다음이 성립한다.

1. (표현의 수로 쓰기) $S$, $S'$, $D$는 $G$의 유한 부분집합이고 $A + B \subseteq S$, $A + (-B) \subseteq S'$, $A + (-A) \subseteq D$라 하자.
   - (i) $r_{A,B}(s) \ge 1$인 것은 정확히 $s \in A + B$일 때이다. 모든 $s \in G$에서 $r_{A,B}(s) \le \min\{|A|, |B|\}$이고, $\sum_{s \in S} r_{A,B}(s) = |A|\,|B|$이다.
   - (ii) $E_{+}(A, B) = \sum_{s \in S} r_{A,B}(s)^2$이다.
   - (iii) $E_{+}(A, B) = \sum_{d \in S'} r_{A,-B}(d)^2$이다.
   - (iv) $E_{+}(A, B) = \sum_{d \in D} r_{A,-A}(d)\, r_{B,-B}(d)$이다.
2. (바꾸어도 같은 것)
   - (i) $E_{+}(A, B) = E_{+}(B, A) = E_{+}(A, -B)$이다.
   - (ii) $x, y \in G$이면 $E_{+}(x + A, y + B) = E_{+}(A, B)$이다.
   - (iii) $G'$이 덧셈 표기로 쓰는 아벨군이고 $\varphi : G \to G'$이 단사인 [[group-homomorphism|준동형]]이면 $E_{+}(\varphi(A), \varphi(B)) = E_{+}(A, B)$이다.
   - (iv) $A_0 \subseteq A$이고 $B_0 \subseteq B$이면 $E_{+}(A_0, B_0) \le E_{+}(A, B)$이다.
3. (가장 작은 값과 가장 큰 값)
   - (i) $|A|\,|B| \le E_{+}(A, B)$이고 $E_{+}(A, B) \le \min\{|A|^2|B|,\ |A|\,|B|^2\}$이다.
   - (ii) $E_{+}(A, B) = |A|\,|B|$인 것은 정확히 $|A + B| = |A|\,|B|$일 때이다.
   - (iii) $A \ne \emptyset$이라 하자. $E_{+}(A, A) = |A|^3$인 것은 정확히 $A$가 $G$의 어떤 [[subgroup|부분군]]의 [[left-coset|잉여류]]일 때이다.
4. (처음 $n$개의 자연수) $n$이 자연수이고 $A = \{1, 2, \dots, n\} \subseteq \mathbb{Z}$이면
   $$
   E_{+}(A, A) = \frac{n(2n^2 + 1)}{3}
   $$
   이다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$, $B$ be finite subsets of $G$, possibly empty. $A + B$, $-B$ and the translate $x + A$ are as in the entry on sumsets, and $\sum_{s \in S}$ is the sum over a finite set.

**Number of representations.** For $s \in G$ put
$$
\begin{aligned}
&r_{A,B}(s) \\
&\quad = |\{(a, b) \in A \times B : a + b = s\}|
\end{aligned}
$$
and call it the **number of representations** of $s$ in $A + B$. Sending $b$ to $-b$ matches the elements of $B$ and $-B$ one to one, so $r_{A,-B}(s)$ is the number of pairs $(a, b) \in A \times B$ with $a - b = s$.

**Additive energy.** The number of ordered quadruples $(a, a', b, b')$ with $a, a' \in A$, $b, b' \in B$ and
$$
a + b = a' + b'
$$
is called the **additive energy** of $A$ and $B$ and is written $E_{+}(A, B)$.

**Multiplicative energy.** For finite subsets $A$, $B$ of an abelian group $M$ written multiplicatively, the definition above is read multiplicatively: the number of quadruples with $ab = a'b'$ is called the **multiplicative energy** and is written $E_{\times}(A, B)$. The role of the sumset is then played by the product of subsets $\{ab : a \in A,\ b \in B\}$, which is called the **product set** and written $A \cdot B$; the role of $-B$ is played by $\{b^{-1} : b \in B\}$. In particular, for finite sets of nonzero real numbers, $M$ is the group $\mathbb{R} - \{0\}$ of (3) in the entry on groups of numbers. Statements (1)–(3) below on additive energy are also used for multiplicative energy, read multiplicatively.

The following hold.

1. (In terms of representations) Let $S$, $S'$, $D$ be finite subsets of $G$ with $A + B \subseteq S$, $A + (-B) \subseteq S'$, $A + (-A) \subseteq D$.
   - (i) $r_{A,B}(s) \ge 1$ exactly when $s \in A + B$. For every $s \in G$ we have $r_{A,B}(s) \le \min\{|A|, |B|\}$, and $\sum_{s \in S} r_{A,B}(s) = |A|\,|B|$.
   - (ii) $E_{+}(A, B) = \sum_{s \in S} r_{A,B}(s)^2$.
   - (iii) $E_{+}(A, B) = \sum_{d \in S'} r_{A,-B}(d)^2$.
   - (iv) $E_{+}(A, B) = \sum_{d \in D} r_{A,-A}(d)\, r_{B,-B}(d)$.
2. (Invariance)
   - (i) $E_{+}(A, B) = E_{+}(B, A) = E_{+}(A, -B)$.
   - (ii) If $x, y \in G$, then $E_{+}(x + A, y + B) = E_{+}(A, B)$.
   - (iii) If $G'$ is an abelian group written additively and $\varphi : G \to G'$ is an injective homomorphism, then $E_{+}(\varphi(A), \varphi(B)) = E_{+}(A, B)$.
   - (iv) If $A_0 \subseteq A$ and $B_0 \subseteq B$, then $E_{+}(A_0, B_0) \le E_{+}(A, B)$.
3. (Smallest and largest values)
   - (i) $|A|\,|B| \le E_{+}(A, B)$ and $E_{+}(A, B) \le \min\{|A|^2|B|,\ |A|\,|B|^2\}$.
   - (ii) $E_{+}(A, B) = |A|\,|B|$ exactly when $|A + B| = |A|\,|B|$.
   - (iii) Let $A \ne \emptyset$. Then $E_{+}(A, A) = |A|^3$ exactly when $A$ is a coset of some subgroup of $G$.
4. (The first $n$ natural numbers) If $n$ is a natural number and $A = \{1, 2, \dots, n\} \subseteq \mathbb{Z}$, then
   $$
   E_{+}(A, A) = \frac{n(2n^2 + 1)}{3}.
   $$
:::

## 직관

[[sumset|덧셈집합]] $A + B$의 크기는 서로 다른 합이 몇 개인지만 봅니다. 덧셈 에너지는 합들이 얼마나 자주 겹치는지를 봅니다. 쌍 $(a, b)$를 공으로, 합 $a + b$를 상자의 번호로 생각하면, 에너지는 같은 상자에 든 두 공을 순서 있게 고르는 방법의 수입니다. 같은 공을 두 번 골라도 됩니다.

공은 모두 $|A|\,|B|$개입니다. 상자마다 공이 하나씩이면 에너지는 공의 수와 같고, 이것이 (3)의 가장 작은 값입니다. 공이 적은 상자에 몰릴수록 $r_{A,B}(s)^2$의 합은 커집니다. 한 상자에 들어갈 수 있는 공은 $\min\{|A|, |B|\}$개까지이므로 에너지에도 위쪽 끝이 있습니다. 공집합이 아닌 $A = B$에서 그 끝에 닿는 것은 부분군의 잉여류뿐입니다.

등식 $a + b = a' + b'$은 $a - b' = a' - b$로도, $a - a' = b' - b$로도 읽을 수 있습니다. 그래서 같은 개수를 합으로 세어도, 차로 세어도 됩니다. (1)의 (ii), (iii), (iv)가 그 세 가지 읽기입니다.

## 성질의 증명

:::proof
네 원소의 묶음 $(a, a', b, b')$($a, a' \in A$, $b, b' \in B$) 가운데 $a + b = a' + b'$인 것 전체의 집합을 $Q$라 하자. $Q$는 $A$, $A$, $B$, $B$의 곱집합의 부분집합이므로 유한집합이고 $|Q| = E_{+}(A, B)$이다.

**(1)** (i) $p(a, b) = a + b$로 정한 함수 $p : A \times B \to G$의 $s$ 위의 [[counting-by-fibres|섬유]]의 크기가 $r_{A,B}(s)$이다. 섬유가 공집합이 아닌 것은 정확히 $s \in A + B$일 때이다. $a + b = s$이면 $b = s - a$이고 $a = s - b$이므로, 섬유의 원소에 첫째 성분을 대응시키는 함수와 둘째 성분을 대응시키는 함수는 단사이다. 따라서 섬유의 크기는 $|A|$와 $|B|$를 넘지 않는다([[image-of-finite-set|유한집합의 상]]의 (2)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)). $p$의 값은 모두 $S$에 속하므로 섬유로 나누어 세기의 (2)와 [[double-counting|두 가지로 세기]]의 (4)에 의해 $\sum_{s \in S} r_{A,B}(s) = |A \times B| = |A|\,|B|$이다.

(ii) $Q$의 원소 $(a, a', b, b')$에 $a + b \in S$를 대응시킨다. $s \in S$ 위의 섬유의 원소를 정하는 것은 $a + b = s$인 쌍 $(a, b)$와 $a' + b' = s$인 쌍 $(a', b')$을 따로 정하는 것과 같으므로, 섬유의 크기는 $r_{A,B}(s)^2$이다. 섬유로 나누어 세기의 (2)를 쓴다.

(iii) $a + b = a' + b'$인 것은 정확히 $a - b' = a' - b$일 때이다. $Q$의 원소에 이 값을 대응시키면 $d \in S'$ 위의 섬유의 크기는, $a - b' = d$인 쌍 $(a, b')$의 개수와 $a' - b = d$인 쌍 $(a', b)$의 개수의 곱 $r_{A,-B}(d)^2$이다.

(iv) $a + b = a' + b'$인 것은 정확히 $a - a' = b' - b$일 때이다. $Q$의 원소에 이 값을 대응시키면 $d \in D$ 위의 섬유의 크기는 $a - a' = d$인 쌍 $(a, a')$의 개수와 $b' - b = d$인 쌍 $(b', b)$의 개수의 곱 $r_{A,-A}(d)\, r_{B,-B}(d)$이다.

**(2)** (i) $(a, a', b, b')$에 $(b, b', a, a')$을 대응시키는 것이 첫째 등식의 전단사이다. (1)의 (ii)를 $A$와 $-B$에 쓰면 $E_{+}(A, -B) = \sum_{d \in S'} r_{A,-B}(d)^2$이고, (1)의 (iii)에 의해 이것은 $E_{+}(A, B)$이다. (ii) $(x + a) + (y + b) = (x + a') + (y + b')$인 것은 정확히 $a + b = a' + b'$일 때이다. (iii) $\varphi$는 단사이고 합을 보존하므로 $\varphi(a) + \varphi(b) = \varphi(a') + \varphi(b')$인 것은 정확히 $a + b = a' + b'$일 때이다. 따라서 묶음의 네 성분을 $\varphi$로 옮기는 것이 전단사이다. (iv) $A_0$, $B_0$에서 만든 묶음은 $A$, $B$에서 만든 묶음이다.

**(3)** $S = A + B$로 두고, 합은 모두 $s \in S$에 걸친 것이다. (i) $0$ 이상인 정수 $r$는 $r \le r^2$을 만족하므로 (1)의 (i)과 (ii)에 의해
$$
\begin{aligned}
|A|\,|B| &= \sum_{s \in S} r_{A,B}(s) \\
&\le \sum_{s \in S} r_{A,B}(s)^2 = E_{+}(A, B)
\end{aligned}
$$
이다. 또 $r_{A,B}(s) \le |A|$이므로 $E_{+}(A, B) \le |A| \sum_{s \in S} r_{A,B}(s) = |A|^2|B|$이고, $r_{A,B}(s) \le |B|$이므로 $E_{+}(A, B) \le |A|\,|B|^2$이다.

(ii) $s \in S$이면 $r_{A,B}(s) \ge 1$이다. 따라서 $r_{A,B}(s)^2 - r_{A,B}(s)$와 $r_{A,B}(s) - 1$은 음이 아니고, 둘 다 $r_{A,B}(s) = 1$일 때만 $0$이다. 음이 아닌 수의 유한 합이 $0$인 것은 정확히 모든 항이 $0$일 때이다. 앞의 수를 더한 것이 $E_{+}(A, B) - |A|\,|B|$이고 뒤의 수를 더한 것이 $|A|\,|B| - |A + B|$이므로, 두 등식은 모두 모든 $s \in S$에서 $r_{A,B}(s) = 1$이라는 것과 같다.

(iii) $B = A$로 둔다. $b' = a + b - a'$이므로, $(a, a', b, b')$에 $((a, a'), b)$를 대응시키는 함수 $Q \to (A \times A) \times A$는 단사이다. 따라서 $|Q| = |A|^3$인 것은 정확히 이 함수가 전사일 때이고(유한집합의 부분집합의 (2)), 이것은 모든 $a, a', b \in A$에서 $(a - a') + b \in A$라는 것, 곧 모든 $g \in A + (-A)$에서 $g + A \subseteq A$라는 것이다. [[stabilizer-of-a-set|집합의 안정자]]의 (1)의 (iv)에 의해 이 조건은 $A + (-A) \subseteq \operatorname{Stab}(A)$와 같다. 집합의 안정자의 (3)의 (i)에 의해 이것은 $|A + A| = |A|$와 같고, 그 (3)의 (ii)에서 $k = 2$로 두면 $A$가 $G$의 어떤 부분군의 잉여류라는 것과 같다.

**(4)** $A + A \subseteq \{2, \dots, 2n\}$이다. $1 \le a, b \le n$이고 $a + b = s$인 쌍의 첫째 성분은 $1 \le a \le n$이고 $s - n \le a \le s - 1$인 정수 $a$ 전체이다. $s = n + 1$이면 $1 \le a \le n$이므로 $n$개이다. $1 \le j \le n - 1$인 정수 $j$에 대하여 $s = n + 1 - j$이면 $1 \le a \le n - j$이고, $s = n + 1 + j$이면 $j + 1 \le a \le n$이므로 둘 다 $n - j$개이다. $\{2, \dots, 2n\}$의 원소는 이것이 전부이다. $i = n - j$로 바꾸어 쓰면 (1)의 (ii)와 [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (2)에 의해
$$
\begin{aligned}
E_{+}(A, A) &= n^2 + 2\sum_{i=1}^{n-1} i^2 \\
&= n^2 + \frac{(n - 1)n(2n - 1)}{3} \\
&= \frac{n(2n^2 + 1)}{3}
\end{aligned}
$$
이다. $n = 1$이면 가운데의 합은 빈 합이고 값은 $1$이다.
:::

## 예시와 반례

:::example[원소가 셋인 집합의 에너지]
$\mathbb{Z}$에서 $A = \{0, 1, 3\}$이라 합시다. 합 $0, 2, 6$은 표현의 수가 $1$이고 합 $1, 3, 4$는 $2$입니다. (1)의 (ii)에 의해 $E_{+}(A, A) = 3 \cdot 1 + 3 \cdot 4 = 15$입니다. 차로 세어도 됩니다. 차 $0$은 표현의 수가 $3$이고 $\pm 1, \pm 2, \pm 3$은 하나씩이므로 (1)의 (iii)에 의해 $9 + 6 = 15$입니다.
:::

:::example[같은 크기의 등차수열과 견주기]
$A = \{1, 2, 3\}$이면 (4)에 의해 $E_{+}(A, A) = \frac{3 \cdot 19}{3} = 19$입니다. 원소가 셋으로 같은 $\{0, 1, 3\}$의 $15$보다 큽니다. (3)이 허락하는 범위는 $9$부터 $27$까지입니다. $\mathbb{Z}_3$ 전체를 $A$로 하면 (3)의 (iii)에 의해 $27$입니다.
:::

:::counterexample[0을 넣은 집합에서 ab = a′b′ 세기]
곱셈 에너지는 군의 부분집합에서 정했습니다. $0$을 넣고 같은 식을 세면 (3)의 위쪽 부등식이 깨질 수 있습니다. $A = B = \{0, 1\}$에서 $ab = a'b'$인 묶음을 셉시다. 곱이 $0$인 쌍 $(a, b)$는 $3$개, 곱이 $1$인 쌍은 $1$개이므로 묶음은 $9 + 1 = 10$개이고, $|A|^2|B| = 8$보다 많습니다. $0 \cdot b = 0$이 모든 $b$에서 성립해, 곱과 첫째 성분이 둘째 성분을 정하지 못하기 때문입니다.
:::

## 확인 질문

:::check[ℤ₇ 전체를 A 로 하고 원소가 3개인 집합을 B 로 하면 덧셈 에너지는 얼마인가요?]
모든 $s \in \mathbb{Z}_7$과 $b \in B$에서 $a = s - b$가 하나씩 있으므로 $r_{A,B}(s) = 3$입니다. (1)의 (ii)에 의해 $E_{+}(A, B) = 7 \cdot 9 = 63$이고, (3)의 위쪽 끝 $|A|\,|B|^2 = 63$과 같습니다.
:::

:::check[원소가 하나인 집합 B 에서 $E_{+}(A, B)$는 얼마인가요?]
$B = \{b\}$이면 $a + b = a' + b$인 것은 정확히 $a = a'$일 때이므로 $E_{+}(A, B) = |A|$입니다. (3)의 아래쪽 끝 $|A|\,|B|$와 위쪽 끝 $|A|\,|B|^2$이 같은 경우입니다.
:::

---
title: 해밍 거리
title_en: Hamming Distance
aliases: [해밍 공간, 단어, 중간 단어, Hamming distance, Hamming space, word]
kind: definition
field: information-theory
msc: ["94B05", "94B25"]
level: undergrad
summary: 체 F 와 자연수 n 에서 Fⁿ 의 두 원소 x, y 사이의 해밍 거리 d_H(x, y) 는 x_i ≠ y_i 인 번호 i 의 개수이다. 이것이 0 이상 n 이하인 정수이고, 0 인 것은 x = y 일 때뿐이며, 대칭이고 삼각부등식을 만족해 (Fⁿ, d_H) 가 거리공간이라는 것, 그리고 거리가 d 인 두 원소 사이에 x 와의 거리가 s, y 와의 거리가 d − s 인 중간 원소가 있다는 것을 보인다.
requires: [set, subset, set-operations, cartesian-product, function, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, metric-space, ring, field, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Block Codes 소절, 해밍 거리의 정의, p.96; Proposition 8.11, p.96–97; Example 8.10, p.96; 8.6절 Exercise 3 (a), p.109; Exercises 16, 17, p.111; 8.1절 끝의 Historical Note, p.98"
    checked: original
    note: "출처는 이진 n-튜플 x, y 에 대하여 해밍 거리 d(x, y) 를 'the number of bits in which x and y differ' 로 정의하고, Proposition 8.11 바로 앞에 'The proof is left as an exercise' 라고 적은 뒤 Proposition 8.11 에서 d(x, y) ≥ 0, d(x, y) = 0 exactly when x = y, d(x, y) = d(y, x), d(x, y) ≤ d(x, z) + d(z, y) 를 진술한다. Exercise 17 은 거리(metric)의 네 조건을 적고 해밍 거리가 ℤ₂ⁿ 위의 거리임을 증명하라고 하며, Exercise 16 (b) 는 이진 n-튜플에서 d(x, y) = d(x + z, y + z) 를 증명하라고 한다. 이 항목은 이진 대신 아무 체 F 위의 Fⁿ 에서 정의하고, (1)–(3)에서 Proposition 8.11 의 거리에 관한 네 성질과 Exercise 17 을 증명한다. 평행이동 불변은 hamming-weight 의 (4)가 진술한다. 8.1절 끝의 Historical Note 는 현대 부호 이론이 1948년 섀넌의 논문에서 시작되었고 해밍이 1940년대 말과 1950년대 초에 벨 연구소에서 선형 부호를 연구하기 시작했다고 적는다. 예시 '세 단어 사이의 거리' 는 Example 8.10 처럼 세 원소 사이의 거리를 모두 계산하는 것이다. 확인 질문 '$F = \\mathbb{Z}_2$, $n = 6$에서 $x = (0, 1, 1, 0, 1, 0)$과 $y = (0, 1, 1, 1, 0, 0)$의 해밍 거리는 얼마인가?' 의 두 단어는 Exercise 3 (a)(p.109)의 (011010), (011100) 과 같은 쌍이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
[[field|체]] $F$의 원소 $0$, 합, 곱, $x - y$는 [[ring|환]]의 표기이다. $n$이 자연수일 때 $F^n$과 그 원소의 좌표 $x_i$, $x = (x_1, \dots, x_n)$, 영벡터 $0 = (0, \dots, 0)$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이고, $\{1, \dots, n\}$과 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이며, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. 거리공간은 [[metric-space|거리공간]]의 것이다.

**해밍 거리.** $F$가 체이고 $n$이 자연수라 하자. $x, y \in F^n$에 대하여
$$
D(x, y) = \{i \in \{1, \dots, n\} : x_i \ne y_i\}
$$
로 두고, 정수
$$
d_{\mathrm{H}}(x, y) = |D(x, y)|
$$
를 $x$와 $y$ 사이의 **해밍 거리**(Hamming distance)라 한다. 아래 (1)에 의해 $D(x, y)$는 유한집합이므로 이 정수가 정해진다. 부호 이론에서는 $F^n$의 원소를 **단어**(word)라고도 부른다.

다음이 성립한다. 아래에서 $F$는 체, $n$은 자연수, $x$, $y$, $z$는 $F^n$의 원소이다.

1. (값의 범위) $D(x, y)$는 유한집합이고, $d_{\mathrm{H}}(x, y)$는 $0 \le d_{\mathrm{H}}(x, y) \le n$인 정수이다. $d_{\mathrm{H}}(x, y) = n$인 것은 정확히 모든 $i \in \{1, \dots, n\}$에서 $x_i \ne y_i$일 때이다.
2. (거리의 조건)
   - (i) $d_{\mathrm{H}}(x, y) = 0$인 것은 정확히 $x = y$일 때이다.
   - (ii) $d_{\mathrm{H}}(x, y) = d_{\mathrm{H}}(y, x)$이다.
   - (iii) $d_{\mathrm{H}}(x, z) \le d_{\mathrm{H}}(x, y) + d_{\mathrm{H}}(y, z)$이다.
3. (해밍 공간) 정수를 실수로 보아 $d_{\mathrm{H}}$를 함수 $F^n \times F^n \to \mathbb{R}$로 보면 $(F^n, d_{\mathrm{H}})$는 거리공간이다. 이 거리공간을 **해밍 공간**(Hamming space)이라 한다.
4. (중간 단어) $d = d_{\mathrm{H}}(x, y)$이고 $s$가 $0 \le s \le d$인 정수이면 다음을 만족하는 $w \in F^n$이 있다.
   - (i) $d_{\mathrm{H}}(x, w) = s$이고 $d_{\mathrm{H}}(w, y) = d - s$이다.
   - (ii) 모든 $i \in \{1, \dots, n\}$에서 $w_i = x_i$이거나 $w_i = y_i$이다.
:::

:::english
The elements $0$, sums, products and $x - y$ of a field $F$ are in the notation of rings. For a natural number $n$, $F^n$, the coordinates $x_i$ of its elements, $x = (x_1, \dots, x_n)$ and the zero vector $0 = (0, \dots, 0)$ are as in (3) of the entry on vector spaces over a field; $\{1, \dots, n\}$ and finite sets are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Metric spaces are as in the entry on metric spaces.

**Hamming distance.** Let $F$ be a field and $n$ a natural number. For $x, y \in F^n$ put
$$
D(x, y) = \{i \in \{1, \dots, n\} : x_i \ne y_i\}
$$
and call the integer
$$
d_{\mathrm{H}}(x, y) = |D(x, y)|
$$
the **Hamming distance** between $x$ and $y$. By (1) below, $D(x, y)$ is a finite set, so this integer is defined. In coding theory the elements of $F^n$ are also called **words**.

The following hold, where $F$ is a field, $n$ a natural number, and $x$, $y$, $z$ are elements of $F^n$.

1. (Range of values) $D(x, y)$ is a finite set and $d_{\mathrm{H}}(x, y)$ is an integer with $0 \le d_{\mathrm{H}}(x, y) \le n$. We have $d_{\mathrm{H}}(x, y) = n$ exactly when $x_i \ne y_i$ for all $i \in \{1, \dots, n\}$.
2. (Metric conditions)
   - (i) $d_{\mathrm{H}}(x, y) = 0$ exactly when $x = y$.
   - (ii) $d_{\mathrm{H}}(x, y) = d_{\mathrm{H}}(y, x)$.
   - (iii) $d_{\mathrm{H}}(x, z) \le d_{\mathrm{H}}(x, y) + d_{\mathrm{H}}(y, z)$.
3. (Hamming space) Regarding integers as real numbers and $d_{\mathrm{H}}$ as a function $F^n \times F^n \to \mathbb{R}$, $(F^n, d_{\mathrm{H}})$ is a metric space. This metric space is called the **Hamming space**.
4. (Intermediate words) If $d = d_{\mathrm{H}}(x, y)$ and $s$ is an integer with $0 \le s \le d$, then there is $w \in F^n$ such that
   - (i) $d_{\mathrm{H}}(x, w) = s$ and $d_{\mathrm{H}}(w, y) = d - s$;
   - (ii) for every $i \in \{1, \dots, n\}$, $w_i = x_i$ or $w_i = y_i$.
:::

## 직관

단어 $x$를 보냈는데 몇 자리가 바뀌어 $y$가 도착했다고 합시다. 해밍 거리 $d_{\mathrm{H}}(x, y)$는 바뀐 자리의 개수, 곧 $x$를 $y$로 만드는 데 필요한 "한 자리 바꾸기"의 가장 적은 횟수입니다. 한 자리를 바꿀 때마다 거리는 많아야 $1$씩 변하므로, $x$에서 출발해 $d_{\mathrm{H}}(x, y)$번보다 적게 바꾸어서는 $y$에 닿을 수 없습니다.

삼각부등식은 이 말로 읽으면 당연합니다. $x$와 $z$가 다른 자리에서는 $x_i \ne y_i$이거나 $y_i \ne z_i$이어야 합니다. 둘 다 같다면 $x_i = y_i = z_i$일 테니까요. 그래서 $x$와 $z$가 다른 자리의 집합은 두 집합 $D(x, y)$, $D(y, z)$의 합집합 안에 들고, 그 개수는 두 개수의 합을 넘지 않습니다.

(4)의 중간 단어는 $x$에서 $y$로 가는 길을 따라 걷다가 $s$걸음째에서 멈춘 단어입니다. $x$와 $y$가 다른 자리 가운데 앞에서부터 $s$개만 $y$의 값으로 바꾸면 됩니다. 이 사실은 뒤에서 "어떤 블록 부호가 오류를 몇 개까지 정정하지 못하는가"를 보일 때 쓰입니다.

## 증명

:::idea
모든 것이 유한집합의 원소의 개수에 관한 사실이다. (2)의 (iii)은 $D(x, z) \subseteq D(x, y) \cup D(y, z)$에서, (4)는 $D(x, y)$의 앞쪽 원소를 하나씩 늘려 가며 세는 함수가 한 번에 $1$ 이하로 늘어난다는 것에서 나온다.
:::

:::hint
(4)에서는 $D = D(x, y)$와 $0 \le m \le n$인 정수 $m$에 대하여 $f(m) = |D \cap \{1, \dots, m\}|$로 두고, $f(m) \ge s$인 가장 작은 $m$을 잡아 보세요. 그 $m$에서 $f(m) = s$입니다.
:::

:::proof
**(1)의 증명.** [[finite-set]]의 (F2)에 의해 $\{1, \dots, n\}$은 원소를 $n$개 갖고, $D(x, y) \subseteq \{1, \dots, n\}$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $D(x, y)$는 유한집합이고 $|D(x, y)| \le n$이다. 원소의 개수는 $0$ 이상인 정수이다. 같은 항목의 2에 의해 $|D(x, y)| = n$이면 $D(x, y) = \{1, \dots, n\}$이고, 거꾸로 $D(x, y) = \{1, \dots, n\}$이면 $|D(x, y)| = n$이다. $D(x, y) = \{1, \dots, n\}$인 것은 정확히 모든 $i$에서 $x_i \ne y_i$일 때이다.

**(2)의 (i)의 증명.** [[finite-set]]의 (F2)에 의해 원소를 $0$개 갖는 집합은 $\emptyset$뿐이므로, $d_{\mathrm{H}}(x, y) = 0$인 것은 정확히 $D(x, y) = \emptyset$, 곧 모든 $i$에서 $x_i = y_i$일 때이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)에 의해 이것은 정확히 $x = y$일 때이다.

**(2)의 (ii)의 증명.** $x_i \ne y_i$인 것은 정확히 $y_i \ne x_i$일 때이므로 $D(x, y) = D(y, x)$이고, 두 수는 같다.

**(2)의 (iii)의 증명.** $i \in D(x, z)$라 하자. $i \notin D(x, y)$이고 $i \notin D(y, z)$이면 $x_i = y_i$이고 $y_i = z_i$이므로 $x_i = z_i$가 되어 $i \in D(x, z)$와 어긋난다. 따라서
$$
D(x, z) \subseteq D(x, y) \cup D(y, z)
$$
이다. $A = D(x, y)$, $B = D(y, z)$로 두면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 $A \cup B$와 $A \cap B$는 유한집합이고 $|A \cup B| + |A \cap B| = |A| + |B|$이다. $|A \cap B| \ge 0$이므로 $|A \cup B| \le |A| + |B|$이다. $A \cup B$는 원소를 $|A \cup B|$개 갖고 $D(x, z) \subseteq A \cup B$이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $|D(x, z)| \le |A \cup B|$이다. 두 부등식을 이으면([[well-ordering-principle]]의 (Z6)) $d_{\mathrm{H}}(x, z) \le d_{\mathrm{H}}(x, y) + d_{\mathrm{H}}(y, z)$이다.

**(3)의 증명.** [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 정수는 실수이고 정수의 합은 실수로서의 합과 같으며, [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 실수의 부등식으로 읽어도 뜻이 같다. 따라서 (1)의 $0 \le d_{\mathrm{H}}(x, y)$와 (2)의 (i)–(iii)이 [[metric-space|거리공간]]의 조건 (i)–(iv)이다.

**(4)의 증명.** $D = D(x, y)$로 두고, $0 \le m \le n$인 정수 $m$에 대하여 $D_m = D \cap \{1, \dots, m\}$, $f(m) = |D_m|$으로 두자. $D_m \subseteq D$이므로 (1)과 같은 까닭으로 $D_m$은 유한집합이고 $f(m)$은 정해진다. $D_0 = \emptyset$이므로 $f(0) = 0$이고, $D_n = D$이므로 $f(n) = d$이다.

먼저 $0 \le m < n$이면 $f(m + 1) = f(m)$이거나 $f(m + 1) = f(m) + 1$임을 보이자. [[finite-set]]의 (F1)에 의해 $\{1, \dots, m+1\} = \{1, \dots, m\} \cup \{m+1\}$이고 $m + 1 \notin \{1, \dots, m\}$이므로, $m + 1 \notin D$이면 $D_{m+1} = D_m$이고, $m + 1 \in D$이면 $D_{m+1} = D_m \cup \{m+1\}$이고 $m + 1 \notin D_m$이다. 뒤의 경우 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $D_{m+1}$은 원소를 $f(m) + 1$개 갖는다.

$S = \{m \in \mathbb{Z} : 0 \le m \le n,\ f(m) \ge s\}$로 두자. $f(n) = d \ge s$이므로 $n \in S$이고 $S$는 공집합이 아니며, $S$의 원소는 $0$ 이상이므로 $S$는 아래로 유계이다. [[well-ordering-principle]]의 3에 의해 $S$는 최소 원소 $m_0$을 갖는다. $m_0 = 0$이면 $s \le f(0) = 0$이므로 $s = 0 = f(m_0)$이다([[well-ordering-principle]]의 (L2)). $m_0 \ge 1$이면 $m_0 - 1 \notin S$이므로 $f(m_0 - 1) < s$, 곧 $f(m_0 - 1) \le s - 1$이고, 위에서 보인 것에 의해 $f(m_0) \le f(m_0 - 1) + 1 \le s$이다. $f(m_0) \ge s$이므로 $f(m_0) = s$이다. 어느 경우든 $|D_{m_0}| = s$이다.

이제 $w \in F^n$을 $i \in D_{m_0}$이면 $w_i = y_i$, $i \notin D_{m_0}$이면 $w_i = x_i$인 원소로 정하자. (ii)는 정의에서 바로 나온다. $i \in D_{m_0}$이면 $i \in D$이므로 $w_i = y_i \ne x_i$이고, $i \notin D_{m_0}$이면 $w_i = x_i$이다. 따라서 $D(x, w) = D_{m_0}$이고 $d_{\mathrm{H}}(x, w) = s$이다. 또 $i \in D_{m_0}$이면 $w_i = y_i$이고, $i \notin D$이면 $w_i = x_i = y_i$이며, $i \in D - D_{m_0}$이면 $w_i = x_i \ne y_i$이다. 따라서 $D(w, y) = D - D_{m_0}$이고, $D_{m_0} \subseteq D$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 $d_{\mathrm{H}}(w, y) = |D| - |D_{m_0}| = d - s$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)는 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 체이고, 그 원소 $[0], [1], \dots, [p-1]$([[integers-modulo-n|법 n의 정수]]의 (1))을 $0, 1, \dots, p - 1$로 줄여 쓴다.

:::example[세 단어 사이의 거리]
$F = \mathbb{Z}_3$, $n = 4$에서 $x = (1, 2, 0, 1)$, $y = (1, 0, 0, 2)$, $z = (2, 0, 0, 2)$라 합시다. $x$와 $y$는 둘째와 넷째 좌표가 다르므로 $D(x, y) = \{2, 4\}$이고 $d_{\mathrm{H}}(x, y) = 2$입니다. 마찬가지로 $D(y, z) = \{1\}$, $D(x, z) = \{1, 2, 4\}$이므로 $d_{\mathrm{H}}(y, z) = 1$, $d_{\mathrm{H}}(x, z) = 3$입니다. 이 경우 삼각부등식 $3 \le 2 + 1$은 등호로 성립합니다. $D(x, y)$와 $D(y, z)$가 서로소이고 그 합집합이 $D(x, z)$이기 때문입니다.
:::

:::example[중간 단어 만들기]
$F = \mathbb{Z}_2$, $n = 5$에서 $x = (0, 0, 0, 0, 0)$, $y = (1, 1, 1, 0, 1)$이면 $D = D(x, y) = \{1, 2, 3, 5\}$이고 $d = 4$입니다. $s = 2$로 두면 증명의 $f(1) = 1$, $f(2) = 2$이므로 $f(m) \ge 2$인 가장 작은 $m$은 $2$이고 $D_2 = \{1, 2\}$입니다. 증명대로 만든 중간 단어는 $w = (1, 1, 0, 0, 0)$이고, $d_{\mathrm{H}}(x, w) = 2$, $d_{\mathrm{H}}(w, y) = 2$입니다.
:::

:::counterexample[중간 단어가 둘인 경우]
(4)의 $w$는 하나로 정해지지 않습니다. $F = \mathbb{Z}_2$, $n = 2$에서 $x = (0, 0)$, $y = (1, 1)$, $s = 1$이면 $w = (1, 0)$과 $w = (0, 1)$이 모두 (i)과 (ii)를 만족합니다. 증명은 앞쪽 좌표부터 바꾸는 규칙으로 그 가운데 $(1, 0)$을 정할 뿐입니다.
:::

## 역사와 맥락

이름의 해밍은 리처드 해밍(Richard Hamming)입니다. 출처의 역사 노트는 현대 부호 이론이 1948년 클로드 섀넌(Claude Shannon)의 논문에서 시작되었고, 해밍이 1940년대 말과 1950년대 초에 벨 연구소에서 돌리던 프로그램이 잡음으로 생긴 간단한 오류에서 회복하지 못하는 데 답답함을 느껴 선형 부호를 연구하기 시작했다고 적습니다.

## 확인 질문

:::check[$F = \mathbb{Z}_2$, $n = 6$에서 $x = (0, 1, 1, 0, 1, 0)$과 $y = (0, 1, 1, 1, 0, 0)$의 해밍 거리는 얼마인가?]
$2$입니다. 두 단어는 넷째와 다섯째 좌표에서만 다르므로 $D(x, y) = \{4, 5\}$입니다.
:::

:::check[$x \ne y$일 때 $d_{\mathrm{H}}(x, y) \ge 1$인 까닭은 무엇인가?]
(2)의 (i)에 의해 $d_{\mathrm{H}}(x, y) = 0$이면 $x = y$입니다. 따라서 $x \ne y$이면 $d_{\mathrm{H}}(x, y) \ne 0$이고, (1)에 의해 $d_{\mathrm{H}}(x, y)$는 $0$ 이상인 정수이므로 $1$ 이상입니다.
:::

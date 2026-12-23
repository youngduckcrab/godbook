---
title: 가산 순서체를 품는 실폐체
title_en: Embedding a Countable Ordered Field in a Real Closed Field
aliases: [실폐체로의 확대, 순서체를 실폐체에 넣기, 가산 부분집합이 정하는 부분체, real closed extension of a countable ordered field, existence of a real closure of a countable ordered field]
kind: theorem
proof: full
field: logic-foundations
msc: ["12J15", "03C64", "12F05"]
level: undergrad
summary: "원소를 자연수로 늘어놓을 수 있는 순서체는, 그 순서를 그대로 물려주고 모든 원소가 대수적인 가산 실폐체 안에 들어 있다. 실폐체를 실폐체 안에 넣으면 대수적인 원소가 새로 생기지 않는다는 것과, 가산 부분집합을 포함하는 가장 작은 부분체가 가산이라는 것도 함께 증명한다."
requires: [finite-set, transcendence-of-e, ordered-field, real-closed-field, extending-orders-of-countable-fields, algebraically-closed-field, field, subfield, factor-theorem-for-polynomials, formal-derivative, irreducible-polynomial, factorization-into-irreducible-polynomials, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, kronecker-theorem, ring-homomorphism, injective-surjective-bijective, countably-infinite-set, injections-and-surjections-compared, operations-on-countable-sets, countable-union-of-enumerated-sets, pairing-of-natural-numbers, recursion-theorem, strong-induction, family-of-sets, algebraic-number, algebraic-numbers-are-countable, field-of-algebraic-numbers, field-of-fractions, complex-field, sqrt2-is-irrational]
sources:
  - ref: netzer-real-algebraic-geometry
    loc: "1절 Real Algebra and Geometry, Definition 1 뒤의 문단 p.1; Theorem 6 의 증명 p.3"
    checked: original
    note: "Definition 1 뒤의 문단은 순서체마다 그 순서를 넓히는 순서를 갖는 대수적인 실폐체 확대가 있다고 증명 없이 적고 그것을 'the real closure' 라 부른다. 이 항목은 원소를 자연수로 늘어놓은 순서체에서만 (1)을 증명하고, 그런 확대가 하나뿐인지는 말하지 않는다. 같은 문단은 모든 실수보다 큰 t 를 갖는 유리함수체 R(t) 의 순서를 예로 든다. 블록 '모든 자연수보다 큰 원소의 제곱근' 은 그 순서를 t 가 만드는 가산 부분체로 줄여 쓴다. Theorem 6 의 증명은 유리함수체의 순서체를 실폐체에 넣는다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "3절 Real Nullstellensatz 의 3.1 (3) Real closed fields, (c)와 그 Remark, (d) p.18"
    checked: original
    note: "(d)의 (i)는 순서체마다 그 순서를 넓히는 실폐체 확대가 있다는 것이고, (ii)는 하나뿐이라는 것이다. 출처는 이 목록을 증명 없이 적는다. (1)은 가산인 경우의 (i)이고, (ii)는 이 항목이 다루지 않는다. 출처의 실폐체는 순서를 갖는 진짜 대수적 확대가 없는 체로 정의되어 이 사이트의 정의와 다르다. (c)의 Remark 는 순서를 정하지 않으면 두 실폐체 확대가 동형이 아닐 수 있다는 것을 순서가 둘인 체 Q(√2) 로 설명한다. 블록 '√2 의 부호가 다른 두 실폐체' 가 같은 예이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
순서체와 양수, 부분체가 물려받은 순서는 [[ordered-field|순서체]]의 것이고, 실폐체는 [[real-closed-field|실폐체]], 부분체는 [[subfield|부분체]], "$K$ 위에서 대수적"은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다.

1. (실폐체 안에 넣기) $(K, <)$가 순서체이고 [[injective-surjective-bijective|전사]] $\mathbb{N} \to K$가 있다고 하자. 그러면 다음을 모두 만족하는 순서체 $R$이 있다.
   - (i) $K$는 $R$의 부분체이고, $K$의 순서 $<$는 $R$에서 물려받은 순서이다.
   - (ii) $R$은 실폐체이다.
   - (iii) $R$의 모든 원소가 $K$ 위에서 대수적이다.
   - (iv) $R$은 가산 무한이다.
2. (실폐체는 대수적으로 늘어나지 않는다) $R$이 실폐체이고, $R$의 부분체 $K$가 물려받은 순서로 실폐체라 하자. 그러면 $K$ 위에서 대수적인 $R$의 원소는 모두 $K$에 속한다. 따라서 (1)에서 $K$가 실폐체이면 (i)–(iii)을 만족하는 $R$은 $K$뿐이다.
3. (가산 부분집합이 정하는 부분체) $F$가 [[field|체]]이고 $C$가 $F$의 가산 부분집합이라 하자. $C$를 포함하는 $F$의 부분체 가운데 가장 작은 것이 있고, 그것을 $D$라 하면 전사 $\mathbb{N} \to D$가 있다. 특히 $F$가 순서체이면 $D$와 물려받은 순서에 (1)을 쓸 수 있다. $C$가 [[finite-set|유한집합]]일 때도 그렇다.
:::

:::english
Ordered fields, positive elements and the ordering inherited by a subfield are those of the entry on ordered fields. Real closed fields, subfields, and elements algebraic over $K$ are those of the respective entries. A countable set is one that is finite or countably infinite.

1. (Embedding in a real closed field) Let $(K, <)$ be an ordered field and suppose there is a surjection $\mathbb{N} \to K$. Then there is an ordered field $R$ satisfying all of the following.
   - (i) $K$ is a subfield of $R$, and the ordering $<$ of $K$ is the one inherited from $R$.
   - (ii) $R$ is real closed.
   - (iii) Every element of $R$ is algebraic over $K$.
   - (iv) $R$ is countably infinite.
2. (Real closed fields do not grow algebraically) Let $R$ be a real closed field and let $K$ be a subfield of $R$ that is real closed in the inherited ordering. Then every element of $R$ that is algebraic over $K$ belongs to $K$. Hence, if $K$ in (1) is real closed, then $K$ is the only $R$ satisfying (i)–(iii).
3. (The subfield determined by a countable subset) Let $F$ be a field and let $C$ be a countable subset of $F$. Among the subfields of $F$ containing $C$ there is a smallest one, and if $D$ denotes it, there is a surjection $\mathbb{N} \to D$. In particular, if $F$ is an ordered field, then (1) applies to $D$ with the inherited ordering. This includes the case where $C$ is finite.
:::

## 직관

순서체에서 다항식의 값이 음수에서 양수로 바뀌는데 그 사이에 근이 없다면, 근을 하나 만들어 붙이면 됩니다. [[extending-orders-of-countable-fields|가산 체의 순서 넓히기]]의 (6)은 이때 순서도 함께 넓힐 수 있다고 말합니다. 남은 일은 이것을 모든 다항식에 대해, 새로 생긴 원소를 계수로 하는 다항식까지 빠짐없이 하는 것입니다.

(1)의 증명은 근을 하나씩 붙이지 않습니다. 근이 이미 모두 들어 있는 대수적으로 닫힌 체 $E$를 먼저 잡고, $E$의 원소를 $e(1), e(2), \dots$로 늘어놓습니다. 그리고 $K$의 양수에서 시작해 $e(n)$을 차례로 살피면서, 지금까지의 목록과 $e(n)$을 모두 양수로 하는 순서체가 $E$ 안에 있으면 목록에 넣고 없으면 넘어갑니다. 끝까지 살피면 더 넣을 것이 없는 목록 $S$가 남고, $S$의 원소와 그 덧셈 역원과 $0$이 모여 $R$이 됩니다. 부호를 바꾸는 다항식의 근이 $R$에 없다면 그것을 붙인 체에도 순서가 있어서, 넣을 수 있었는데 넣지 않은 원소가 생깁니다.

각 단계에서 하는 일은 "있는가"라는 물음에 답하는 것뿐입니다. 어느 순서체가 있는지를 정해 두지 않으므로 단계마다 순서를 하나씩 고르는 일이 없습니다. 다만 $e$를 바꾸면 살피는 차례가 달라지고, $E$ 안에서 다른 부분집합이 나올 수 있습니다.

(2)는 실폐체 $K$가 더 큰 실폐체 안에서 이미 대수적인 원소를 모두 갖고 있다는 뜻입니다. $K$ 위의 다항식의 근을 $R$에서 하나 찾으면, 도함수의 근 사이에 끼워서 그 근을 $K$ 안의 사잇값 성질만으로 다시 찾을 수 있습니다.

## 증명

:::idea
(3)은 이미 있는 원소들에 차, 곱, 역원을 한꺼번에 더하는 일을 되풀이한다. (1)은 대수적으로 닫힌 가산 확대체 안에서 양수의 집합을 [[recursion-theorem|재귀 정리]]로 넓혀 더 넓힐 수 없게 만들고, 그 극대성에서 사잇값 성질을 얻는다. (2)는 다항식의 차수에 대한 강한 귀납법이다.
:::

:::hint
(1)에서 $T \subseteq E$에 대한 조건을 "$T$의 원소가 모두 양수인 순서를 갖는 $E$의 부분체가 있다"로 둡니다. 순서 자체를 목록에 적지 않습니다.
:::

:::hint
$R$을 포함하는 $E$의 부분체에 $S$의 원소가 모두 양수인 순서가 있으면, 그 부분체의 양수는 모두 자기 차례에 $S$에 들어갔어야 합니다.
:::

:::hint
(2)에서 $p$의 근 $x$가 $p'$의 근이 아니면, $x$에 이웃한 $p'$의 근들 사이에서 $p$는 증가하거나 감소합니다.
:::

:::proof
**쓰는 사실.** "순서체의 (n)", "실폐체의 (n)", "부분체의 (n)", "순서 넓히기의 (n)", "단순 확대의 (n)"은 각각 [[ordered-field|순서체]], [[real-closed-field|실폐체]], [[subfield|부분체]], [[extending-orders-of-countable-fields|가산 체의 순서 넓히기]], [[simple-algebraic-extension|단순 확대]]의 (n)이다. $\operatorname{Ps}$는 순서 넓히기의 것이다. 공집합이 아닌 가산집합에는 $\mathbb{N}$에서 오는 전사가 있고, 거꾸로 $\mathbb{N}$에서 오는 전사가 있는 집합은 가산이다([[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)).

**3의 증명.** $C \cup \{0, 1\}$은 공집합이 아니고, [[operations-on-countable-sets|가산집합의 연산]]의 (5)와 (6)에 의해 가산이다. 그 집합을 상으로 갖는 함수 $u_1 : \mathbb{N} \to F$를 하나 잡는다. 함수 $u : \mathbb{N} \to F$에 대하여 함수 $u^{+} : \mathbb{N} \to F$를 다음 식으로 정한다. [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 $\pi$와 (1)에 의해 자연수 $m$은 $m = \pi(j, \pi(k, l))$로 꼭 한 가지로 쓰인다.
$$
\begin{aligned}
j = 1: \quad & u^{+}(m) = u(k), \\
j = 2: \quad & u^{+}(m) = u(k) - u(l), \\
j = 3: \quad & u^{+}(m) = u(k)\,u(l), \\
j \ge 4: \quad & u(k) \ne 0 \text{이면} \\
& u^{+}(m) = u(k)^{-1}, \\
& u(k) = 0 \text{이면 } u^{+}(m) = 0.
\end{aligned}
$$
재귀 정리에 의해 $u_{n+1} = (u_n)^{+}$인 함수들 $u_1, u_2, \dots$가 정해진다. $D_n = \{u_n(k) : k \in \mathbb{N}\}$, $D = \bigcup_{n=1}^{\infty} D_n$으로 둔다. $j = 1$인 경우에서 $D_n \subseteq D_{n+1}$이다.

$D$는 부분체이다. $1 \in D_1$이다. $a, b \in D$이면 $a, b \in D_n$인 $n$이 있고, $a - b$와 $ab$, 그리고 $a \ne 0$일 때 $a^{-1}$은 $D_{n+1}$에 속한다. 부분체의 (1)의 판정법이 성립한다. $C \subseteq D_1 \subseteq D$이다.

$D$는 가장 작다. $D'$이 $C$를 포함하는 $F$의 부분체라 하자. $0, 1 \in D'$이므로 $D_1 \subseteq D'$이고, $D_n \subseteq D'$이면 $u^{+}$의 식에서 $D_{n+1} \subseteq D'$이다. 귀납법에 의해 $D \subseteq D'$이다.

$(n, k)$에서의 값이 $u_n(k)$인 함수는 집합열 $(D_n)$을 열거하므로 [[countable-union-of-enumerated-sets|열거가 주어진 집합열의 합집합]]의 (1)에 의해 전사 $\mathbb{N} \to D$가 있다. $F$가 순서체이면 $D$는 순서체의 (9)에 의해 물려받은 순서로 순서체이다. 유한집합은 가산이다.

**1의 증명.** *설정.* [[algebraically-closed-field|대수적으로 닫힌 체]]의 (6)에 의해, $K$를 부분체로 갖고 대수적으로 닫혀 있으며 가산 무한이고 모든 원소가 $K$ 위에서 대수적인 체 $E$가 있다. 이런 $E$ 하나와 전사 $e : \mathbb{N} \to E$ 하나를 잡는다. $K$의 양수 전체의 집합을 $K_{>0}$으로 쓴다.

$E$의 부분집합 $T$가 다음을 만족할 때 $T$를 이 증명에서 "가능하다"고 한다.

- $K_{>0} \subseteq T$이고, $T$를 포함하는 $E$의 부분체 $F$와, $T$의 원소가 모두 양수인 $F$의 순서가 있다.

가능한 집합 전체를 $\mathcal{X}$라 하자. $F = K$와 주어진 순서를 보면 $K_{>0} \in \mathcal{X}$이다. 함수 $h : \mathbb{N} \times \mathcal{X} \to \mathcal{X}$를, $T \cup \{e(n)\}$이 가능하면 $h(n, T) = T \cup \{e(n)\}$, 아니면 $h(n, T) = T$로 정한다. 재귀 정리에 의해 $T_1 = K_{>0}$이고 $T_{n+1} = h(n, T_n)$인 가능한 집합들 $T_1, T_2, \dots$가 정해진다. $n \le m$이면 $T_n \subseteq T_m$이다.
$$
S = \bigcup_{n=1}^{\infty} T_n
$$
으로 둔다. 가능한 집합은 $0$을 원소로 갖지 않으므로 $0 \notin S$이다.

*체 $R$.* $T_n$을 포함하는 $E$의 부분체 전체의 [[family-of-sets|교집합]]을 $G_n$이라 하자. $E$가 그런 부분체이므로 빈 집합족의 교집합이 아니다. 부분체의 (1)의 조건은 교집합에서도 성립하므로 $G_n$은 $E$의 부분체이고, $T_n$을 포함하는 $E$의 부분체는 모두 $G_n$을 포함한다. $n \le m$이면 $T_n \subseteq T_m \subseteq G_m$이므로 $G_n \subseteq G_m$이다. $R = \bigcup_{n=1}^{\infty} G_n$으로 둔다. $R$의 두 원소는 하나의 $G_n$에 함께 들어 있으므로 부분체의 (1)에 의해 $R$은 $E$의 부분체이다. $S \subseteq R$이다. 또 $K$의 원소는 $0$이거나 $K_{>0}$의 원소이거나 $K_{>0}$의 원소의 덧셈 역원이므로 $K \subseteq G_1 \subseteq R$이다. 부분체의 (5)의 (i)에 의해 $K$는 $R$의 부분체이다.

$R$은 $E$의 부분집합이므로 가산집합의 연산의 (1)에 의해 가산이고, 공집합이 아니므로 전사 $\mathbb{N} \to R$이 있다.

*$R$의 순서.* $-1 \notin \operatorname{Ps}_R(S)$임을 보인다. 아니라 하자. 그러면 $-1 = \sum_{i=1}^{r} c_i g_i^2$이고, 각 $c_i$는 $S$의 원소로 된 유한한 열의 곱이며 $g_i \in R$이다. 이 식에 나오는 $S$의 원소와 $g_i$는 유한 개이다. $S$의 원소마다 그것이 속하는 $T_n$의 가장 작은 번호가 있고, $g_i$마다 그것이 속하는 $G_n$의 가장 작은 번호가 있다. 그 유한 개의 번호보다 작지 않은 $m$을 잡으면 $-1 \in \operatorname{Ps}_{G_m}(T_m)$이다. $T_m$은 가능하므로 $T_m$을 포함하는 $E$의 부분체 $F$와 $T_m$의 원소가 모두 양수인 $F$의 순서가 있다. $G_m \subseteq F$이고 부분체의 (5)의 (i)에 의해 $G_m$은 $F$의 부분체이므로, 순서 넓히기의 (1)의 (ii)에 의해 $-1 \in \operatorname{Ps}_F(T_m)$이다. 이것은 순서 넓히기의 (4)에 어긋난다.

따라서 순서 넓히기의 (3)에 의해 $S$의 원소가 모두 양수인 $R$의 순서가 있다. 그런 순서 하나를 $R$의 순서로 한다(아래의 (★)에서 하나뿐임이 드러난다).

*극대성.* 다음을 보인다.

(★) $F$가 $R$을 포함하는 $E$의 부분체이고 $S$의 원소가 모두 양수인 $F$의 순서가 있으면, $F = R$이고 그 순서의 양수 전체의 집합은 $S$이다.

$y \in F$가 그 순서에서 양수라 하자. $e$가 전사이므로 $y = e(n)$인 $n$이 있다. $T_n \cup \{y\}$는 $K_{>0}$을 포함하고 $F$의 부분집합이며 원소가 모두 $F$에서 양수이므로 가능하다. $h$의 정의에 의해 $y \in T_{n+1} \subseteq S$이다. 그래서 $F$의 양수 전체의 집합은 $S$이다. $F$의 원소는 $0$이거나 양수이거나 양수의 덧셈 역원이고 $S \subseteq R$이므로 $F \subseteq R$이다.

(★)을 $F = R$과 위에서 준 순서에 쓰면 $R$의 양수 전체의 집합은 $S$이다. 곧 $0$이 아닌 $x \in R$마다 $x$와 $-x$ 가운데 꼭 하나가 $S$에 속한다. 순서체의 (5)에 의해 순서는 양수의 집합으로 정해지므로, $S$의 원소가 모두 양수인 $R$의 순서는 이것 하나뿐이다.

*(i).* $x, y \in K$이고 $K$에서 $x < y$이면 $y - x \in K_{>0} \subseteq S$이므로 $R$에서도 $x < y$이다. $K$에서 $x < y$가 아니면 $x = y$이거나 $y < x$이고, 그때 $R$에서도 $x = y$이거나 $y < x$이므로 $x < y$가 아니다.

*(iii)과 (iv).* $E$의 모든 원소가 $K$ 위에서 대수적이므로 $R$의 원소도 그렇다. $R$은 가산이고, 순서체의 (2)의 (ii)에 의해 무한집합이다.

*(ii).* $f \in R[Y]$이고 $a, b \in R$이 $a < b$, $f(a) < 0 < f(b)$를 만족한다고 하자. $f \ne 0$이므로 [[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (2)에 의해 $f = c\,h_1 \cdots h_k$이고, $c \in R$은 $0$이 아니며 각 $h_j$는 $R$ 위의 모닉 기약 다항식이다. 순서체의 (6)의 (i)에 의해
$$
\begin{aligned}
-1 &= \operatorname{sgn} f(a) \cdot \operatorname{sgn} f(b) \\
&= (\operatorname{sgn} c)^2 \\
&\quad \cdot \prod_{j=1}^{k} \operatorname{sgn} h_j(a) \cdot \operatorname{sgn} h_j(b)
\end{aligned}
$$
이다. 인수가 모두 $1$이나 $-1$이므로 $\operatorname{sgn} h_j(a) \cdot \operatorname{sgn} h_j(b) = -1$인 $j$가 있다. 그런 $h_j$ 하나를 $p$라 하자.

$E$는 대수적으로 닫혀 있고 $p$는 상수 다항식이 아니므로 $p(\theta) = 0$인 $\theta \in E$가 있다. 대수적 원소와 최소다항식의 (5)에 의해 $\theta$는 $R$ 위에서 대수적이고 $p$가 그 최소다항식이다. $L = R[Y]/pR[Y]$라 하고 $\iota : R \to L$이 [[kronecker-theorem|크로네커의 정리]]의 설정의 것이라 하자. 단순 확대의 (2)에 의해 환 동형사상 $\eta : L \to R(\theta)$가 있고, 모든 $x \in R$에서 $\eta(\iota(x)) = x$이다. $R(\theta)$는 $E$의 부분집합이므로 가산이고, 따라서 전사 $\mathbb{N} \to R(\theta)$가 있고 $\eta^{-1}$을 합성하면 전사 $\mathbb{N} \to L$이 있다. 순서 넓히기의 (6)에 의해, $R$의 원소 $x$, $y$에서 $x < y$인 것이 정확히 $\iota(x) < \iota(y)$일 때인 $L$의 순서가 있다.

$\eta^{-1} : R(\theta) \to L$은 $1$을 $1$로 보내는 환 준동형이므로 순서체의 (9)에 의해 "$\eta^{-1}(u) < \eta^{-1}(v)$일 때, 그리고 그때에만 $u < v$"인 관계는 $R(\theta)$의 순서이다. $x \in S$이면 $R$에서 $0 < x$이므로 $\iota(0) < \iota(x)$, 곧 $\eta^{-1}(0) < \eta^{-1}(x)$이다. 그래서 이 순서에서 $S$의 원소는 모두 양수이다. $R(\theta)$는 $R$을 포함하는 $E$의 부분체이므로 (★)에 의해 $R(\theta) = R$이고 $\theta \in R$이다.

대수적 원소와 최소다항식의 (6)에 의해 $p = Y - \theta$이다. $a - \theta < b - \theta$이고 $\operatorname{sgn}(a - \theta) \cdot \operatorname{sgn}(b - \theta) = -1$이므로 $a - \theta < 0 < b - \theta$, 곧 $a < \theta < b$이다. $p$는 $f$의 인수이므로 $f(\theta) = 0$이다. 따라서 $R$은 실폐체이다.

**2의 증명.** 자연수 $d$에 대한 다음 명제를 [[strong-induction|강한 귀납법]]으로 증명한다: "$p \in K[Y]$이고 $\deg p = d$이면, $p$의 $R$ 안의 근은 모두 $K$에 속한다." $K$ 위에서 대수적인 원소는 영이 아닌 $p \in K[Y]$의 근이고, 영이 아닌 상수 다항식에는 근이 없으므로 이것으로 충분하다.

$d = 1$이면 $p = cY + c_0$의 근은 $-c^{-1}c_0 \in K$이다.

$d \ge 2$이고 $d$보다 작은 차수에서 참이라 하자. $\deg p = d$이고 $x \in R$, $p(x) = 0$이라 하자. 순서체의 (2)의 (ii)에 의해 $K$의 표수는 $0$이므로 [[formal-derivative|형식적 도함수]]의 (5)에 의해 $\deg p' = d - 1 \ge 1$이다. $p' \in K[Y]$이므로 귀납 가정에 의해 $p'$의 $R$ 안의 근은 모두 $K$에 속하고, [[factor-theorem-for-polynomials|인수 정리]]의 (4)에 의해 유한 개이다. $x$가 그 가운데 하나이면 $x \in K$이다. 이제 $p'(x) \ne 0$이라 하자.

$B$를 순서체 $K$에서 순서체의 (8)이 $p$에 주는 원소라 하자. $K$의 순서는 $R$에서 물려받은 것이므로 $R$에서 만들어도 같은 원소이고, 따라서 $-B \le x \le B$이다. $K$의 유한 부분집합
$$
\begin{aligned}
&\{-(B + 1),\ B + 1\} \\
&\quad \cup \{y \in R : p'(y) = 0\}
\end{aligned}
$$
의 원소는 어느 것도 $x$와 같지 않고, $-(B + 1) < x < B + 1$이다. 이 집합의 원소 가운데 $x$보다 작은 것 중 가장 큰 것을 $a$, $x$보다 큰 것 중 가장 작은 것을 $b$라 하자(순서체의 (4)의 (ii)). $a, b \in K$이고 $a < x < b$이며, $I = \{y \in R : a < y < b\}$에는 $p'$의 근이 없다.

$I$는 사이에 닫혀 있으므로 실폐체의 (3)의 (iii)에 의해 $p'$의 부호는 $I$에서 일정하다. 그 부호가 양이면 실폐체의 (6)의 (i)을 $a < x$와 $x < b$에 써서 $p(a) < p(x) = 0 < p(b)$이고, 음이면 같은 방법으로 $p(a) > 0 > p(b)$이다. 어느 경우에나 $\operatorname{sgn} p(a) \cdot \operatorname{sgn} p(b) = -1$이다. $p \in K[Y]$이고 $a, b \in K$이며 $K$가 실폐체이므로, 실폐체의 (1)을 $K$에 쓰면 $a < c < b$이고 $p(c) = 0$인 $c \in K$가 있다. $x$와 $c$는 둘 다 $I$에 속하는 $p$의 근이다. $x \ne c$이면 $I$가 원소를 둘 이상 가지므로 실폐체의 (6)의 (ii)에 의해 $p$의 근은 $I$에 많아야 하나이고, 모순이다. 따라서 $x = c \in K$이다.

마지막 문장: $K$가 실폐체이고 $R$이 (i)–(iii)을 만족하면 $R$의 모든 원소가 $K$에 속하므로 $R = K$이고, (i)에 의해 순서도 같다. 거꾸로 $K$ 자신은 (i)–(iii)을 만족한다.
:::

## 예시와 반례

:::example[유리수체에서 시작하면]
$K = \mathbb{Q}$라 합시다. 실수인 [[algebraic-number|대수적 수]] 전체의 집합 $A$는 (1)의 네 조건을 모두 만족합니다. 유리수를 모두 원소로 갖고, 실폐체의 (7)의 (iii)에 의해 $\mathbb{R}$에서 물려받은 순서로 실폐체이며, 대수적 수의 (2)에 의해 모든 원소가 $\mathbb{Q}$ 위에서 대수적이고, [[algebraic-numbers-are-countable|대수적 수는 가산 개]]의 (3)에 의해 가산 무한입니다. $\mathbb{Q}$의 순서는 하나뿐이므로 (i)의 순서도 맞습니다.

$\mathbb{R}$은 (i)과 (ii)를 만족하지만, $e$처럼 대수적 수가 아닌 실수가 있으므로([[transcendence-of-e|e의 초월성]]) $A$보다 큽니다. (2)를 $K = A$, $R = \mathbb{R}$에 쓰면 $A$ 위에서 대수적인 실수는 모두 $A$에 속합니다. 그러므로 $\mathbb{R}$이 $A$에 더하는 원소는 $A$ 위에서 대수적이지 않은 것뿐입니다.
:::

:::example[모든 자연수보다 큰 원소의 제곱근]
$\mathbb{R}[Y]$의 [[field-of-fractions|분수체]]에는 "분자와 분모의 곱의 최고차계수가 양수인 것이 양수"인 순서가 있고, 이 순서에서 $t = [(Y, 1)]$은 모든 자연수 $n$의 $n \cdot 1$보다 큽니다. (3)을 $C = \{t\}$에 쓰면 $t$를 원소로 갖는 가장 작은 부분체 $D$와 전사 $\mathbb{N} \to D$가 있습니다. 그래서 (1)에 의해 $D$를 부분체로 갖고 $D$의 순서를 넓히는 실폐체 $R$이 있습니다.

$t > 0$이므로 $s^2 = t$, $s > 0$인 $s \in R$이 있습니다. 자연수 $n$에서 $(n \cdot 1)^2 = n^2 \cdot 1 < t = s^2$이므로 $n \cdot 1 < s$입니다. $s \le n \cdot 1$이면 $s^2 \le (n \cdot 1)^2$이 되기 때문입니다. 또 $1 < s$에서 $s < s^2 = t$입니다. 곧 $s$도 모든 자연수보다 크지만 $t$보다는 작습니다. 이 방법을 되풀이하면 $R$ 안에서 $t$의 $4$제곱근, $8$제곱근도 얻고, 이것들도 모든 자연수보다 큽니다. (1)은 아르키메데스 성질을 갖지 않는 순서체에도 똑같이 쓸 수 있습니다.
:::

:::counterexample[√2 의 부호가 다른 두 실폐체]
$\sqrt{2}$는 유리수가 아니고([[sqrt2-is-irrational|√2는 무리수이다]]), 체 $K = \{r + s\sqrt{2} : r, s \in \mathbb{Q}\}$에는 $\sqrt{2} > 0$인 순서와 $\sqrt{2} < 0$인 순서가 있습니다. $\sqrt{2}$를 원소로 갖는 $K$의 부분체는 유리수를 모두 갖고 있어서 $K$뿐이므로, (3)에 의해 전사 $\mathbb{N} \to K$가 있습니다. 첫째 순서에 (1)을 써서 얻은 것을 $R_1$, 둘째 순서에 써서 얻은 것을 $R_2$라 합시다. 둘 다 $K$를 부분체로 갖습니다.

$R_1$에서는 $\sqrt{2} > 0$이므로 $z^2 = \sqrt{2}$인 $z \in R_1$이 있습니다. $R_2$에서는 $\sqrt{2} < 0$이므로 $\sqrt{2}$가 제곱이 아닙니다. 그래서 $K$의 원소를 그대로 두는 [[ring-homomorphism|환 준동형]] $R_1 \to R_2$는 없습니다. 있다면 $z$의 상의 제곱이 $\sqrt{2}$가 되기 때문입니다. 체 $K$만 정하고 순서를 정하지 않으면 (1)의 $R$은 이만큼 달라질 수 있습니다.
:::

## 확인 질문

:::check[전사 e 를 바꾸면 E 의 다른 부분집합이 R 로 나올 수 있나요?]
나올 수 있습니다. $\mathbb{Q}$를 $\mathbb{C}$ 안에 옮긴 $K = \iota(\mathbb{Q})$에 보통의 순서를 주고 $E = \mathbb{A}$라 합시다([[complex-field|복소수체]], [[field-of-algebraic-numbers|대수적 수 전체의 체]]). $\alpha = \iota(\sqrt[3]{2})$라 하고, $\omega \in \mathbb{A}$를 $\omega^2 + \omega + 1 = 0$인 수라 합시다.

$e(1) = \alpha$이면 $\alpha \in S$입니다. 실수인 대수적 수를 $\iota$로 옮긴 체가 $\alpha$를 양수로 하는 순서를 갖기 때문입니다. $e(1) = \omega\alpha$이면 $\omega\alpha \in S$입니다. $\alpha$와 $\omega\alpha$는 둘 다 [[irreducible-polynomial|기약 다항식]] $Y^3 - \iota(2)$의 근이므로 단순 확대의 (2)에 의해 $K$의 원소를 그대로 두고 $\omega\alpha$를 $\alpha$로 보내는 환 동형사상 $K(\omega\alpha) \to K(\alpha)$가 있고, 이것으로 순서를 물려받을 수 있기 때문입니다. $\alpha$와 $\omega\alpha$가 한 순서체에 함께 들 수는 없습니다. 그러면 $\omega$도 들고 $(2\omega + 1)^2 = -3$이 되어 제곱이 음수이기 때문입니다. 따라서 두 경우의 $R$은 $\mathbb{A}$의 서로 다른 부분집합입니다.
:::

:::check[K 가 실수인 대수적 수 전체이면 (1)의 E 와 R 은 어떻게 다른가요?]
$K$가 이미 실폐체이므로 (2)에 의해 $R = K$입니다. 구성을 따라가면 $T_n$이 처음부터 끝까지 $K_{>0}$이고 새로 들어가는 원소가 없습니다. 그러나 $E$는 $K$보다 큽니다. $E$는 대수적으로 닫혀 있어서 $z^2 = -1$인 $z$를 갖는데, 순서체인 $K$에는 그런 원소가 없습니다. $E$에서 $K$에 속하지 않는 원소는 하나도 $S$에 들지 못합니다.
:::

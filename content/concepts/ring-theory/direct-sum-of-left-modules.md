---
title: 왼쪽 가군의 유한 직합
title_en: Finite Direct Sums of Left Modules
aliases: [왼쪽 가군의 직합, 왼쪽 가군의 내부 직합, 멱등원과 직합 분해, 환의 왼쪽 아이디얼 분해, 직곱 위의 가군, direct sum of left modules, internal direct sum, idempotents and decompositions, modules over a product ring]
kind: theorem
field: ring-theory
msc: ["16D70"]
level: undergrad
summary: 왼쪽 가군의 유한 직합과 내부 직합을 정의하고, 직합으로 나누는 것이 합성해도 그대로인 준동형을 주는 것과 같음을 보인다. 환을 왼쪽 아이디얼의 내부 직합으로 나누는 것은 1 을 서로 직교하는 멱등원의 합으로 쓰는 것과 같다. 환의 직곱 위의 가군은 각 인자 위의 가군으로 나뉜다.
requires: [ring, left-module, homomorphism-of-left-modules, center-and-opposite-ring, direct-sum-of-modules, internal-direct-sum-of-submodules, direct-product-of-rings, modules-vector-spaces-and-abelian-groups, independence-and-basis-of-modules, matrix-ring-over-a-ring]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.14, p.8; Theorem 2.6 아래의 Exercise, p.25"
    checked: original
    note: "출처는 대수의 두 표현의 직합을 V_1 ⊕ V_2 위의 작용 a(v_1 ⊕ v_2) = av_1 ⊕ av_2 로 정의한다. (1)은 유한 개의 직합으로 적었다. Exercise 는 대수의 직합 위의 표현 V 를 인자마다의 단위원으로 1_i V 로 나누고, 거꾸로 인자마다의 표현에서 직합의 표현을 만든다. (5)가 이것이다."
  - ref: bresar-wedderburn-artin
    loc: "Examples 2.8 (c), Example 2.11, p.4; Theorem 3.1 의 증명, p.7"
    checked: original
    note: "출처는 증명의 끝에서 서로 곱하면 0 이고 합이 1 인 멱등원 e_1, …, e_n 을 얻는다. (4)는 이런 멱등원의 열과 환의 왼쪽 아이디얼로의 내부 직합이 같은 것임을 보인다. 예시 '$M_{2 \\times 2}(k)$를 열로 나누기'의 멱등원은 Examples 2.8 (c)의 것이고, 두 조각은 Example 2.11 의 왼쪽 아이디얼과 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|환]]이라 하자. [[left-module|왼쪽 가군]]과 그 부분가군, 몫가군, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], 동형사상, $\operatorname{Ker}$, $\operatorname{Ran}$, $\operatorname{ModHom}_R$을 쓴다. 멱등원과 중심 $Z(R)$은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. $n$은 $0$ 이상인 정수이다.

**직합.** $M_1, \dots, M_n$이 왼쪽 $R$-가군의 열이라 하자. 덧셈군을 $\mathbb{Z}$-가군으로 보아 만든 [[direct-sum-of-modules|가군의 유한 직합]]의 아벨군 $\bigoplus_{i=1}^{n} M_i$에 모든 $i$에서 $(rx)_i = r\,x_i$인 스칼라배를 준 것을 $M_1, \dots, M_n$의 **직합**이라 하고 $\bigoplus_{i=1}^{n} M_i$, $M_1 \oplus \cdots \oplus M_n$으로 쓴다. 성분 $x_i$, 포함 $\iota_i : M_i \to \bigoplus_{j=1}^{n} M_j$, 사영 $\operatorname{pr}_i : \bigoplus_{j=1}^{n} M_j \to M_i$는 그 항목의 것이다. 모든 $i$에서 $M_i = M$이면 직합을 $M^n$으로 쓴다. $R$이 가환환이면 이것은 그 항목의 직합이다.

**내부 직합.** $M$이 왼쪽 $R$-가군이고 $N_1, \dots, N_n$이 그 부분가군의 열이라 하자. $M$이 $N_1, \dots, N_n$의 **내부 직합**인 것은 정확히, 모든 $x \in M$에 대하여 모든 $i$에서 $x_i \in N_i$이고 $x = \sum_{i=1}^{n} x_i$인 열 $x_1, \dots, x_n$이 하나씩만 있을 때이다. 이 $x_i$를 $x$의 **$N_i$-성분**이라 한다. 이것은 $\mathbb{Z}$-가군 $M$이 그 부분가군 $N_1, \dots, N_n$의 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]이라는 것과 같다.

다음이 성립한다.

1. (직합) $M_1, \dots, M_n$이 왼쪽 $R$-가군의 열이고 $W = \bigoplus_{i=1}^{n} M_i$라 하자.
   - (i) $W$는 왼쪽 $R$-가군이고, $n = 0$이면 영가군이다. $\iota_i$와 $\operatorname{pr}_i$는 $R$-준동형이고, $\operatorname{pr}_i \circ \iota_i = i_{M_i}$, $j \ne i$이면 $\operatorname{pr}_j \circ \iota_i$는 영 준동형이며, 모든 $x \in W$에서 $x = \sum_{i=1}^{n} \iota_i(x_i)$이다.
   - (ii) $Q$가 왼쪽 $R$-가군이라 하자. $R$-준동형 $f_i : M_i \to Q$의 열마다 모든 $i$에서 $f \circ \iota_i = f_i$인 $R$-준동형 $f : W \to Q$가 정확히 하나 있고 $f(x) = \sum_{i=1}^{n} f_i(x_i)$이다. $R$-준동형 $g_i : Q \to M_i$의 열마다 모든 $i$에서 $\operatorname{pr}_i \circ g = g_i$인 $R$-준동형 $g : Q \to W$가 정확히 하나 있고 $g(y)_i = g_i(y)$이다.
   - (iii) $f_i : M_i \to M_i'$이 $R$-준동형의 열이면, $x$를 $i$번째 성분이 $f_i(x_i)$인 원소로 보내는 함수 $W \to \bigoplus_{i=1}^{n} M_i'$은 $R$-준동형이다. 모든 $f_i$가 동형사상이면 이것도 동형사상이다.
   - (iv) $\sigma$가 $\{1, \dots, n\}$에서 자기 자신으로의 전단사이면 $W \cong \bigoplus_{i=1}^{n} M_{\sigma(i)}$이다. $M_{n+1}$도 왼쪽 $R$-가군이면 $\bigoplus_{i=1}^{n+1} M_i \cong W \oplus M_{n+1}$이다. $m \ge 0$이고 $M_{n+1}, \dots, M_{n+m}$도 왼쪽 $R$-가군이면 $\bigoplus_{i=1}^{n+m} M_i \cong W \oplus \bigoplus_{j=1}^{m} M_{n+j}$이다.
2. (내부 직합) $M$이 왼쪽 $R$-가군이고 $N_1, \dots, N_n$이 그 부분가군의 열이라 하자.
   - (i) $M$이 $N_1, \dots, N_n$의 내부 직합인 것은 정확히, $y$를 $\sum_{i=1}^{n} y_i$로 보내는 $R$-준동형 $\bigoplus_{i=1}^{n} N_i \to M$이 동형사상일 때이고, 또 정확히 $N_1 + \cdots + N_n = M$이면서 $\sum_{i=1}^{n} y_i = 0$, $y_i \in N_i$이면 모든 $y_i = 0$일 때이다. 이때 $x$를 그 $N_i$-성분으로 보내는 함수 $M \to N_i$는 전사인 $R$-준동형이다.
   - (ii) $M$이 두 부분가군 $N$, $K$의 내부 직합인 것은 정확히 $N + K = M$이고 $N \cap K = \{0\}$일 때이고, 그때 $K$의 원소 $y$를 $y + N$으로 보내는 함수 $K \to M/N$은 동형사상이다.
   - (iii) $n \ge 1$이고 $W = N_1 + \cdots + N_{n-1}$이라 하자. $M$이 $N_1, \dots, N_n$의 내부 직합인 것은 정확히 $M$이 $W$, $N_n$의 내부 직합이고 $W$가 $N_1, \dots, N_{n-1}$의 내부 직합일 때이다.
   - (iv) $\varphi : M \to M'$이 왼쪽 $R$-가군의 동형사상이고 $M$이 $N_1, \dots, N_n$의 내부 직합이면 $M'$은 $\varphi(N_1), \dots, \varphi(N_n)$의 내부 직합이다. (1)의 $W$는 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$의 내부 직합이다.
3. (멱등인 준동형) $M$이 왼쪽 $R$-가군이라 하자. $R$-준동형 $\pi : M \to M$이 $\pi \circ \pi = \pi$를 만족하면 $M$은 $\operatorname{Ran} \pi$, $\operatorname{Ker} \pi$의 내부 직합이고, $\operatorname{Ran} \pi = \{x \in M : \pi(x) = x\}$이다. 거꾸로 $M$이 부분가군 $N$, $K$의 내부 직합이면 $\pi \circ \pi = \pi$, $\operatorname{Ran} \pi = N$, $\operatorname{Ker} \pi = K$인 $R$-준동형 $\pi : M \to M$이 정확히 하나 있다.
4. (환의 분해와 멱등원)
   - (i) 왼쪽 $R$-가군 $R$이 왼쪽 아이디얼 $L_1, \dots, L_n$의 내부 직합이라 하고, $e_i$를 $1$의 $L_i$-성분이라 하자. 그러면 $1 = \sum_{i=1}^{n} e_i$이고, $e_ie_i = e_i$, $i \ne j$이면 $e_ie_j = 0$이며, $L_i = Re_i$이다. $x \in R$의 $L_i$-성분은 $xe_i$이다.
   - (ii) 거꾸로 $e_1, \dots, e_n \in R$이 $1 = \sum_{i=1}^{n} e_i$, $e_ie_i = e_i$, $i \ne j$이면 $e_ie_j = 0$을 만족하면, 왼쪽 $R$-가군 $R$은 $Re_1, \dots, Re_n$의 내부 직합이다.
   - (iii) 왼쪽 아이디얼 $L$에 대하여, $R$이 $L$, $L'$의 내부 직합인 왼쪽 아이디얼 $L'$이 있는 것은 정확히 $L = Re$인 멱등원 $e \in R$이 있을 때이다. $e$가 멱등원이면 $Re = \{x \in R : xe = x\}$이다.
   - (iv) (i)에서 모든 $L_i$가 양쪽 아이디얼인 것은 정확히 모든 $e_i$가 $Z(R)$에 속할 때이다. 이때 $n \ge 1$이고, 모든 $L_i \ne \{0\}$이면 $L_i = e_iRe_i$는 단위원 $e_i$를 갖는 환이며, $x$를 $i$번째 성분이 $xe_i$인 원소로 보내는 함수 $R \to \prod_{i=1}^{n} L_i$는 환 동형사상이다.
5. (직곱 위의 가군) $h$가 자연수이고 $R_1, \dots, R_h$가 단위원을 갖는 환의 열이며 $R = \prod_{i=1}^{h} R_i$([[direct-product-of-rings|환의 직곱]]의 (8))라 하자. $a \in R_i$에 대하여 $i$번째 성분이 $a$이고 나머지 성분이 $0$인 $R$의 원소를 $\varepsilon_i(a)$로 쓰고 $c_i = \varepsilon_i(1)$이라 하자. $M$, $M'$이 왼쪽 $R$-가군이라 하자.
   - (i) $c_1, \dots, c_h$는 $Z(R)$의 원소이고 (4)의 (ii)의 조건을 만족한다. $c_iM = \{c_ix : x \in M\} = \{x \in M : c_ix = x\}$는 $M$의 부분가군이고, $M$은 $c_1M, \dots, c_hM$의 내부 직합이며 $x$의 $c_iM$-성분은 $c_ix$이다.
   - (ii) $c_iM$은 $ax = \varepsilon_i(a)x$($a \in R_i$)로 왼쪽 $R_i$-가군이고, $r \in R$, $x \in c_iM$이면 $rx = r_ix$이다. $c_iM$의 $R$-부분가군과 $R_i$-부분가군은 같다.
   - (iii) $\varphi : M \to M'$이 $R$-준동형이면 모든 $i$에서 $\varphi(c_iM) \subseteq c_iM'$이다. $M \cong M'$인 것은 정확히 모든 $i$에서 왼쪽 $R_i$-가군으로 $c_iM \cong c_iM'$일 때이다. $i \ne j$이면 $\operatorname{ModHom}_R(c_iM, c_jM')$의 원소는 영 준동형뿐이다.
   - (iv) 거꾸로 $M_i$가 왼쪽 $R_i$-가군인 열 $M_1, \dots, M_h$마다, 덧셈군의 직합 $\bigoplus_{i=1}^{h} M_i$는 $(rx)_i = r_ix_i$로 왼쪽 $R$-가군이고 그 $c_iM$에 해당하는 부분가군은 왼쪽 $R_i$-가군으로 $M_i$와 동형이다.
6. (체 위의 대수) $k$가 체이고 $R$이 $k$-대수이며, 왼쪽 $R$-가군 $M$이 부분가군 $N_1, \dots, N_n$의 내부 직합이고 모든 $N_i$가 $k$ 위에서 유한차원이면, $M$도 유한차원이고 $\dim_k M = \sum_{i=1}^{n} \dim_k N_i$이다.
:::

:::english
Let $R$ be a ring with identity. We use left modules and their submodules and quotient modules, homomorphisms of left modules, isomorphisms, $\operatorname{Ker}$, $\operatorname{Ran}$ and $\operatorname{ModHom}_R$. Idempotents and the center $Z(R)$ are those of the entry on centers and opposite rings. $n$ is an integer with $n \ge 0$.

**Direct sums.** Let $M_1, \dots, M_n$ be left $R$-modules. The abelian group $\bigoplus_{i=1}^{n} M_i$ of the entry on finite direct sums of modules, formed by regarding the additive groups as $\mathbb{Z}$-modules, with the scalar multiplication $(rx)_i = r\,x_i$ for all $i$, is called the **direct sum** of $M_1, \dots, M_n$ and written $\bigoplus_{i=1}^{n} M_i$ or $M_1 \oplus \cdots \oplus M_n$. The components $x_i$, the inclusions $\iota_i : M_i \to \bigoplus_{j=1}^{n} M_j$ and the projections $\operatorname{pr}_i : \bigoplus_{j=1}^{n} M_j \to M_i$ are those of that entry. If $M_i = M$ for all $i$, the direct sum is written $M^n$. If $R$ is commutative, this is the direct sum of that entry.

**Internal direct sums.** Let $M$ be a left $R$-module and $N_1, \dots, N_n$ submodules of $M$. $M$ is the **internal direct sum** of $N_1, \dots, N_n$ exactly when, for every $x \in M$, there is exactly one sequence $x_1, \dots, x_n$ with $x_i \in N_i$ for all $i$ and $x = \sum_{i=1}^{n} x_i$. This $x_i$ is called the **$N_i$-component** of $x$. This is the same as saying that the $\mathbb{Z}$-module $M$ is the internal direct sum of its submodules $N_1, \dots, N_n$ in the sense of the entry on internal direct sums of submodules.

The following hold.

1. (Direct sums) Let $M_1, \dots, M_n$ be left $R$-modules and $W = \bigoplus_{i=1}^{n} M_i$.
   - (i) $W$ is a left $R$-module, and it is a zero module if $n = 0$. $\iota_i$ and $\operatorname{pr}_i$ are $R$-homomorphisms, $\operatorname{pr}_i \circ \iota_i = i_{M_i}$, $\operatorname{pr}_j \circ \iota_i$ is the zero homomorphism if $j \ne i$, and $x = \sum_{i=1}^{n} \iota_i(x_i)$ for all $x \in W$.
   - (ii) Let $Q$ be a left $R$-module. For each sequence of $R$-homomorphisms $f_i : M_i \to Q$ there is exactly one $R$-homomorphism $f : W \to Q$ with $f \circ \iota_i = f_i$ for all $i$, and $f(x) = \sum_{i=1}^{n} f_i(x_i)$. For each sequence of $R$-homomorphisms $g_i : Q \to M_i$ there is exactly one $R$-homomorphism $g : Q \to W$ with $\operatorname{pr}_i \circ g = g_i$ for all $i$, and $g(y)_i = g_i(y)$.
   - (iii) If $f_i : M_i \to M_i'$ is a sequence of $R$-homomorphisms, the function $W \to \bigoplus_{i=1}^{n} M_i'$ sending $x$ to the element with $i$th component $f_i(x_i)$ is an $R$-homomorphism. If all $f_i$ are isomorphisms, so is it.
   - (iv) If $\sigma$ is a bijection from $\{1, \dots, n\}$ to itself, then $W \cong \bigoplus_{i=1}^{n} M_{\sigma(i)}$. If $M_{n+1}$ is also a left $R$-module, then $\bigoplus_{i=1}^{n+1} M_i \cong W \oplus M_{n+1}$. If $m \ge 0$ and $M_{n+1}, \dots, M_{n+m}$ are also left $R$-modules, then $\bigoplus_{i=1}^{n+m} M_i \cong W \oplus \bigoplus_{j=1}^{m} M_{n+j}$.
2. (Internal direct sums) Let $M$ be a left $R$-module and $N_1, \dots, N_n$ submodules of $M$.
   - (i) $M$ is the internal direct sum of $N_1, \dots, N_n$ exactly when the $R$-homomorphism $\bigoplus_{i=1}^{n} N_i \to M$ sending $y$ to $\sum_{i=1}^{n} y_i$ is an isomorphism, and also exactly when $N_1 + \cdots + N_n = M$ and $\sum_{i=1}^{n} y_i = 0$ with $y_i \in N_i$ implies that all $y_i = 0$. In that case the function $M \to N_i$ sending $x$ to its $N_i$-component is a surjective $R$-homomorphism.
   - (ii) $M$ is the internal direct sum of two submodules $N$, $K$ exactly when $N + K = M$ and $N \cap K = \{0\}$, and then the function $K \to M/N$ sending $y \in K$ to $y + N$ is an isomorphism.
   - (iii) Let $n \ge 1$ and $W = N_1 + \cdots + N_{n-1}$. $M$ is the internal direct sum of $N_1, \dots, N_n$ exactly when $M$ is the internal direct sum of $W$, $N_n$ and $W$ is the internal direct sum of $N_1, \dots, N_{n-1}$.
   - (iv) If $\varphi : M \to M'$ is an isomorphism of left $R$-modules and $M$ is the internal direct sum of $N_1, \dots, N_n$, then $M'$ is the internal direct sum of $\varphi(N_1), \dots, \varphi(N_n)$. The $W$ of (1) is the internal direct sum of $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$.
3. (Idempotent homomorphisms) Let $M$ be a left $R$-module. If an $R$-homomorphism $\pi : M \to M$ satisfies $\pi \circ \pi = \pi$, then $M$ is the internal direct sum of $\operatorname{Ran} \pi$, $\operatorname{Ker} \pi$, and $\operatorname{Ran} \pi = \{x \in M : \pi(x) = x\}$. Conversely, if $M$ is the internal direct sum of submodules $N$, $K$, there is exactly one $R$-homomorphism $\pi : M \to M$ with $\pi \circ \pi = \pi$, $\operatorname{Ran} \pi = N$, $\operatorname{Ker} \pi = K$.
4. (Decompositions of the ring and idempotents)
   - (i) Let the left $R$-module $R$ be the internal direct sum of left ideals $L_1, \dots, L_n$, and let $e_i$ be the $L_i$-component of $1$. Then $1 = \sum_{i=1}^{n} e_i$, $e_ie_i = e_i$, $e_ie_j = 0$ if $i \ne j$, and $L_i = Re_i$. The $L_i$-component of $x \in R$ is $xe_i$.
   - (ii) Conversely, if $e_1, \dots, e_n \in R$ satisfy $1 = \sum_{i=1}^{n} e_i$, $e_ie_i = e_i$, and $e_ie_j = 0$ for $i \ne j$, then the left $R$-module $R$ is the internal direct sum of $Re_1, \dots, Re_n$.
   - (iii) For a left ideal $L$, there is a left ideal $L'$ such that $R$ is the internal direct sum of $L$, $L'$ exactly when there is an idempotent $e \in R$ with $L = Re$. If $e$ is an idempotent, $Re = \{x \in R : xe = x\}$.
   - (iv) In (i), all $L_i$ are two-sided ideals exactly when all $e_i$ belong to $Z(R)$. In that case $n \ge 1$, and if all $L_i \ne \{0\}$, then $L_i = e_iRe_i$ is a ring with identity $e_i$, and the function $R \to \prod_{i=1}^{n} L_i$ sending $x$ to the element with $i$th component $xe_i$ is a ring isomorphism.
5. (Modules over a direct product) Let $h$ be a natural number, $R_1, \dots, R_h$ rings with identity, and $R = \prod_{i=1}^{h} R_i$ as in (8) of the entry on direct products of rings. For $a \in R_i$, write $\varepsilon_i(a)$ for the element of $R$ with $i$th component $a$ and all other components $0$, and put $c_i = \varepsilon_i(1)$. Let $M$, $M'$ be left $R$-modules.
   - (i) $c_1, \dots, c_h$ are elements of $Z(R)$ and satisfy the conditions of (4)(ii). $c_iM = \{c_ix : x \in M\} = \{x \in M : c_ix = x\}$ is a submodule of $M$, $M$ is the internal direct sum of $c_1M, \dots, c_hM$, and the $c_iM$-component of $x$ is $c_ix$.
   - (ii) $c_iM$ is a left $R_i$-module by $ax = \varepsilon_i(a)x$ ($a \in R_i$), and $rx = r_ix$ for $r \in R$, $x \in c_iM$. The $R$-submodules and the $R_i$-submodules of $c_iM$ are the same.
   - (iii) If $\varphi : M \to M'$ is an $R$-homomorphism, then $\varphi(c_iM) \subseteq c_iM'$ for all $i$. $M \cong M'$ exactly when $c_iM \cong c_iM'$ as left $R_i$-modules for all $i$. If $i \ne j$, the only element of $\operatorname{ModHom}_R(c_iM, c_jM')$ is the zero homomorphism.
   - (iv) Conversely, for each sequence $M_1, \dots, M_h$ with $M_i$ a left $R_i$-module, the direct sum $\bigoplus_{i=1}^{h} M_i$ of additive groups is a left $R$-module by $(rx)_i = r_ix_i$, and its submodule corresponding to $c_iM$ is isomorphic to $M_i$ as a left $R_i$-module.
6. (Algebras over a field) Let $k$ be a field and $R$ a $k$-algebra. If a left $R$-module $M$ is the internal direct sum of submodules $N_1, \dots, N_n$ and all $N_i$ are finite-dimensional over $k$, then $M$ is finite-dimensional and $\dim_k M = \sum_{i=1}^{n} \dim_k N_i$.
:::

## 직관

직합은 가군을 나란히 놓은 것이고, 내부 직합은 한 가군이 이미 그렇게 나뉘어 있다는 말입니다. 원소마다 성분이 하나씩 정해지므로 "$N_i$-성분을 읽는" 함수가 생기고, 이 함수를 $M$에서 자신으로 가는 준동형으로 보면 두 번 해도 한 번 한 것과 같습니다. (3)은 거꾸로 그런 준동형이 있으면 가군이 둘로 나뉜다는 것입니다.

환 $R$을 왼쪽 가군으로 보고 나누면 $1$도 나뉩니다. $R$의 모든 원소는 $x = x1$이므로 $1$의 성분 $e_i$만 알면 $x$의 성분이 $xe_i$로 정해집니다. 그래서 환을 왼쪽 아이디얼로 나누는 일은 $1 = e_1 + \cdots + e_n$이라는 등식 하나로 적힙니다. 행렬환에서 $I_n = E_{1,1} + \cdots + E_{n,n}$은 행렬을 열로 나누는 것입니다.

$e_i$들이 중심에 속하면 왼쪽으로만 나뉜 것이 아니라 환 자체가 직곱으로 나뉩니다. 그때는 (5)에 의해 가군도 함께 나뉘고, 서로 다른 조각 사이에는 $0$이 아닌 준동형이 없습니다. 직곱 위의 가군을 아는 것은 인자마다 가군을 하나씩 아는 것과 같습니다.

## 증명

:::idea
덧셈에 관한 것은 $\mathbb{Z}$-가군의 [[direct-sum-of-modules|가군의 유한 직합]]과 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]에서 가져오고, 나온 함수가 스칼라배를 보존하는지만 확인한다. (4)는 등식 $1 = \sum_i e_i$의 왼쪽에 $x$를 곱해 성분을 읽는 것이고, (5)는 중심에 속하는 멱등원 $c_i$를 가군에 곱하는 것이다.
:::

:::hint
(4)의 (i)에서 $e_j$의 성분을 두 가지로 읽는다. $e_j = \sum_i e_je_i$이고, $e_j \in L_j$이다.
:::

:::hint
(5)의 (iii)에서 $x \in c_iM$이면 $x = c_ix$이고, $c_jM'$의 원소 $y$는 $y = c_jy$이다.
:::

:::proof
**1의 증명.** $\mathbb{Z}$-가군의 직합으로서 $W$는 아벨군이다. 스칼라배의 네 조건은 성분마다 성립하고, $\iota_i(rx) = r\iota_i(x)$, $\operatorname{pr}_i(rx) = r\operatorname{pr}_i(x)$이다. (i)의 나머지는 가군의 유한 직합의 (2), (4)이다. (ii)와 (iii)의 함수는 같은 항목의 (5), (6)에 의해 덧셈을 보존하고, 조건을 만족하는 덧셈군의 준동형은 하나뿐이다. $f(rx) = \sum_i f_i(rx_i) = \sum_i rf_i(x_i) = rf(x)$이고 $g(ry)_i = g_i(ry) = rg_i(y)$이므로 $R$-준동형이다. 모든 $f_i$가 동형사상이면 $f_i^{-1}$로 만든 준동형이 역함수이다.

(iv)의 동형사상은 차례로 가군의 유한 직합의 (10)의 함수, (9)의 (i)의 함수, (9)의 (ii)의 함수의 역함수이다. 이 함수들은 성분의 자리만 옮기므로 스칼라배를 보존한다.

**2의 증명.** (i) $y$를 $\sum_i y_i$로 보내는 함수는 (1)의 (ii)에 의해 $R$-준동형이다. 부분가군의 내부 직합의 (2)에 의해 세 조건은 같고, 성분을 읽는 함수는 이 준동형의 역함수와 $\operatorname{pr}_i$의 합성이므로 $R$-준동형이며 전사이다.

(ii)와 (iii)은 같은 항목의 (3), (5), (7)이다. $y$를 $y + N$으로 보내는 함수는 $R$-준동형 $\pi_N$을 $K$로 제한한 것이다. (iii)에서 $W$는 [[left-module|왼쪽 가군]]의 (3)의 (ii)에 의해 부분가군이다. (iv)는 같은 항목의 (8)과 (6)이고, $\varphi(N_i)$와 $\operatorname{Ran} \iota_i$는 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (2)의 (i)에 의해 부분가군이다.

**3의 증명.** $x \in M$이면 $x = \pi(x) + (x - \pi(x))$이고 $\pi(x - \pi(x)) = \pi(x) - \pi(x) = 0$이므로 $M = \operatorname{Ran} \pi + \operatorname{Ker} \pi$이다. $y = \pi(x)$이면 $\pi(y) = \pi(\pi(x)) = y$이고, $\pi(y) = y$이면 $y \in \operatorname{Ran} \pi$이다. 따라서 $\operatorname{Ran} \pi$의 원소가 $\operatorname{Ker} \pi$에 속하면 $y = \pi(y) = 0$이다. (2)의 (ii)를 쓴다.

거꾸로 $M$이 $N$, $K$의 내부 직합이면 $x$를 그 $N$-성분으로 보내는 함수 $\pi$는 (2)의 (i)에 의해 $R$-준동형이고, $N$의 원소의 $N$-성분은 자신, $K$의 원소의 $N$-성분은 $0$이므로 세 등식이 성립한다. $\pi'$도 세 등식을 만족하면 $y \in N$에서 $\pi'(y) = y$, $z \in K$에서 $\pi'(z) = 0$이므로 $\pi'(y + z) = y = \pi(y + z)$이다.

**4의 증명.** (i) $1 = \sum_i e_i$는 성분의 정의이다. $x \in R$이면 $x = x1 = \sum_i xe_i$이고 $L_i$가 왼쪽 아이디얼이므로 $xe_i \in L_i$이다. 따라서 $x$의 $L_i$-성분은 $xe_i$이다. $x = e_j$이면 $e_j \in L_j$이므로 $L_j$-성분은 $e_j$, 다른 성분은 $0$이다. 곧 $e_je_j = e_j$이고 $i \ne j$이면 $e_je_i = 0$이다. $x \in L_i$이면 $x$는 자신의 $L_i$-성분이므로 $x = xe_i \in Re_i$이고, $e_i \in L_i$이므로 $Re_i \subseteq L_i$이다.

(ii) $Re_i$는 왼쪽 아이디얼이고 $x = \sum_i xe_i$이므로 그 합은 $R$이다. $\sum_i r_ie_i = 0$이면 오른쪽에 $e_j$를 곱해 $r_je_j = 0$이다. (2)의 (i)을 쓴다.

(iii) $R$이 $L$, $L'$의 내부 직합이면 (i)에 의해 $1$의 $L$-성분 $e$는 멱등원이고 $L = Re$이다. 거꾸로 $e$가 멱등원이면 $(1 - e)(1 - e) = 1 - e - e + e = 1 - e$이고 $e(1 - e) = 0 = (1 - e)e$이므로 (ii)에 의해 $R$은 $Re$, $R(1 - e)$의 내부 직합이다. $x = re$이면 $xe = re = x$이고, $xe = x$이면 $x \in Re$이다.

(iv) 모든 $L_i$가 양쪽 아이디얼이라 하고 $x \in R$이라 하자. $x = \sum_i e_ix = \sum_i xe_i$이고 $e_ix, xe_i \in L_i$이므로, 성분이 하나뿐이라는 것에서 $e_ix = xe_i$이다. 거꾸로 $e_i \in Z(R)$이면 $(re_i)s = (rs)e_i \in Re_i = L_i$이다. 이때 $R \ne \{0\}$이므로 $n \ge 1$이고, $re_i = re_ie_i = e_ire_i$이므로 $L_i = e_iRe_i$이다. $L_i \ne \{0\}$이면 $e_i \ne 0$이므로 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (4)에 의해 $L_i$는 단위원 $e_i$를 갖는 환이다.

$x$를 $(xe_i)_i$로 보내는 함수는 덧셈을 보존하고, $xye_i = xye_ie_i = (xe_i)(ye_i)$이므로 환 준동형이다. $R$이 $L_1, \dots, L_n$의 내부 직합이므로 $y_i \in L_i$인 열마다 성분이 $y_i$인 $x = \sum_i y_i$가 정확히 하나 있다. 곧 이 함수는 전단사이다.

**5의 증명.** (i) $rc_i = \varepsilon_i(r_i) = c_ir$이므로 $c_i \in Z(R)$이다. $\sum_i c_i = 1$, $c_ic_i = c_i$, $i \ne j$이면 $c_ic_j = 0$인 것은 성분을 보면 된다. $c_i(c_ix) = c_ix$이므로 $c_iM$의 두 표현이 같고, $c_ix - c_iy = c_i(x - y)$, $r(c_ix) = c_i(rx)$이므로 부분가군이다. $x = 1x = \sum_i c_ix$이고, $\sum_i y_i = 0$, $y_i \in c_iM$이면 $c_j$를 곱해 $y_j = c_jy_j = \sum_i c_jc_iy_i = 0$이다. (2)의 (i)을 쓴다.

(ii) $\varepsilon_i$는 덧셈과 곱셈을 보존하고 $\varepsilon_i(1) = c_i$는 $c_iM$에서 항등함수로 작용하므로 네 조건이 성립한다. $x \in c_iM$이면 $rx = r(c_ix) = (rc_i)x = \varepsilon_i(r_i)x = r_ix$이다. 따라서 $R$의 스칼라배에 닫힌 것과 $R_i$의 스칼라배에 닫힌 것이 같다.

(iii) $\varphi(c_ix) = c_i\varphi(x)$이므로 앞 문장이 성립한다. $\varphi$가 동형사상이면 $\varphi^{-1}(c_iM') \subseteq c_iM$이기도 하므로 $\varphi$를 제한한 $c_iM \to c_iM'$은 전단사이고, $\varphi(ax) = \varphi(\varepsilon_i(a)x) = a\varphi(x)$이므로 $R_i$-동형사상이다. 거꾸로 모든 $i$에서 $R_i$-동형사상 $f_i : c_iM \to c_iM'$이 있으면 (ii)에 의해 $f_i(rx) = f_i(r_ix) = r_if_i(x) = rf_i(x)$이므로 $f_i$는 $R$-동형사상이고, (2)의 (i)과 (1)의 (iii)에 의해 $M \cong \bigoplus_i c_iM \cong \bigoplus_i c_iM' \cong M'$이다. $\varphi : c_iM \to c_jM'$이 $R$-준동형이고 $i \ne j$이면 $\varphi(x) = \varphi(c_ix) = c_i\varphi(x) = c_i(c_j\varphi(x)) = 0$이다.

(iv) 네 조건은 성분마다 성립한다. $c_ix$는 $i$번째 성분이 $x_i$이고 나머지 성분이 $0$인 원소이므로 이 가군을 $M$이라 할 때 $c_iM = \operatorname{Ran} \iota_i$이고, $\iota_i(ax) = \varepsilon_i(a)\iota_i(x)$이므로 $\iota_i : M_i \to c_iM$은 $R_i$-동형사상이다.

**6의 증명.** $M$과 $N_i$는 왼쪽 가군의 (10)의 (i)에 의해 $k$ 위의 벡터공간과 부분공간이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $k$-가군과 그 부분가군이다. 내부 직합의 조건은 덧셈에만 관한 것이므로 $k$-가군 $M$은 $N_1, \dots, N_n$의 내부 직합이다. 모든 $N_i$에 길이 $\dim_k N_i$인 기저가 있으므로 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (8)의 (iv)에 의해 $M$에 길이 $\sum_i \dim_k N_i$인 기저가 있다.
:::

## 예시와 반례

:::example[$M_{2 \times 2}(k)$를 열로 나누기]
$k$가 체이고 $R = M_{2 \times 2}(k)$라 하겠습니다. [[matrix-ring-over-a-ring|환 위의 행렬환]]의 $E_{1,1}$, $E_{2,2}$는 (4)의 (ii)의 조건을 만족하므로 왼쪽 $R$-가군 $R$은 $RE_{1,1}$, $RE_{2,2}$의 내부 직합입니다.
$$
\begin{aligned}
\begin{pmatrix} a & b \\ c & d \end{pmatrix} E_{1,1} &= \begin{pmatrix} a & 0 \\ c & 0 \end{pmatrix}, \\
\begin{pmatrix} a & b \\ c & d \end{pmatrix} E_{2,2} &= \begin{pmatrix} 0 & b \\ 0 & d \end{pmatrix}
\end{aligned}
$$
이므로 두 성분은 첫째 열과 둘째 열입니다. $E_{1,1}$은 중심에 속하지 않으므로 (4)의 (iv)에 의해 두 왼쪽 아이디얼이 모두 양쪽 아이디얼인 것은 아니고, 이 분해는 환의 직곱을 주지 않습니다.
:::

:::counterexample[나머지 조각과 멱등원은 하나로 정해지지 않을 수 있다]
같은 $R$에서 $f = \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}$이라 하겠습니다. $ff = f$이고
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix} f = \begin{pmatrix} a + b & 0 \\ c + d & 0 \end{pmatrix}
$$
이므로 $Rf = RE_{1,1}$입니다. 같은 왼쪽 아이디얼이 다른 두 멱등원 $E_{1,1}$과 $f$에서 나옵니다. 나머지 조각은
$$
R(I_2 - f) = \Bigl\{ \begin{pmatrix} -b & b \\ -d & d \end{pmatrix} : b, d \in k \Bigr\}
$$
이고 $RE_{2,2}$와 다릅니다. 멱등원이 정해지는 것은 (4)의 (i)처럼 두 조각을 모두 정했을 때입니다. 다만 (2)의 (ii)에 의해 두 나머지 조각은 모두 $R/RE_{1,1}$과 동형입니다.
:::

## 확인 질문

:::check[$R = \mathbb{R} \times \mathbb{R}$ 위의 왼쪽 가군은 무엇인가?]
(5)에 의해 실수 위의 벡터공간 $V_1$, $V_2$를 하나씩 정하고 $(a, b)(v_1, v_2) = (av_1, bv_2)$로 정한 것입니다(환의 직곱의 원소를 짝으로 적었습니다). $V_1 = \mathbb{R}$, $V_2 = \{0\}$인 가군과 $V_1 = \{0\}$, $V_2 = \mathbb{R}$인 가군은 덧셈군이 동형이지만 $R$-가군으로는 동형이 아닙니다. $c_1$이 앞에서는 항등함수로, 뒤에서는 영 준동형으로 작용하기 때문입니다.
:::

:::check[(4)의 (i)에서 $L_i = \{0\}$이면 $e_i$는 무엇인가?]
$e_i \in L_i$이므로 $e_i = 0$입니다. $0$도 멱등원이고 $R0 = \{0\}$이므로 (i)과 (ii)의 등식이 그대로 성립합니다. (iv)에서 $L_i \ne \{0\}$을 가정하는 것은 $\{0\}$이 단위원을 갖는 환이 아니기 때문입니다.
:::

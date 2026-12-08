---
title: 정역 위 자유 가군의 자유 계수
title_en: Rank of a Free Module over an Integral Domain
aliases: [자유 계수, 자유 가군의 계수, 기저의 길이의 유일성, 정역 위 자유 가군의 기저의 크기, rank of a free module, invariant basis number]
kind: theorem
field: ring-theory
msc: ["13C10"]
level: undergrad
summary: 정역 D 위의 자유 가군에서 기저의 길이는 모두 같다. 이 길이를 자유 계수라 한다. Dⁿ의 원소들을 분수체로 옮기면 일차독립과 생성이 보존되므로, 길이 n인 기저가 있는 가군에서 일차독립인 열의 길이는 n 이하이고 생성하는 열의 길이는 n 이상이며, 길이 n인 생성하는 열은 기저이다. Dᵐ ≅ Dⁿ이면 m = n이고, 자유 계수는 동형으로 보존되며 직합에서 더해지고, 체 위에서는 차원과 같다.
requires: [set, function, injective-surjective-bijective, field, integral-domain, ring-homomorphism, finite-sums-in-a-ring, field-of-fractions, universal-property-of-field-of-fractions, common-denominator-in-field-of-fractions, matrix-over-a-ring, matrix-product-over-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, invertible-matrix-over-a-field, module, module-homomorphism, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Free Modules 절의 Rank 소절: 'Module Rank'(def-rank-module), source/main.ptx:15060–15068; 'Rank of Rⁿ', 15076–15081; 주의 15136–15141; 'Rⁿ/IRⁿ ≅ (R/I)ⁿ'(lem-ri-mod-isos), 15143–15156; 'Uniqueness of Rank over Commutative Rings'(thm-uniqueness-of-rank-over-commutative-rings), 15158–15210; 주의 15212–15217; 절 끝의 요약 15253–15258. 같은 장 Generated Modules and Linear Independence 절의 Linear Independence 소절: '{3} Linearly Independent in ℤ'(exe-3-linearly-independent-in-z), 14682–14689. Free Modules 절의 Bases 소절: 연습문제 14864–14870. Vector Spaces 절: 표 'Modules vs. Vector Spaces'(mod-vs-vs), 15295–15314; Classification Theorem and Rank-Nullity 소절의 탐구(exe-surjective-dimension), 15864–15890. Qualifying Exams 부록, June 2020 절의 Section II: Rings, Modules, and Linear Algebra 소절: 'Problem 5 (*)', 26394–26432; January 2021 절의 Section II: Rings, Modules, and Linear Algebra 소절: 'Problem 6', 25932–25965; June 2011 절의 Section III: Linear Algebra and Modules 소절: 'Problem 11', 32482–32509"
    checked: original
    note: "출처 'Module Rank' 는 영환이 아닌 가환환 위의 자유 가군의 기저의 크기를 rank 라 부른다(15060–15068). 이 항목은 정역 위에서 그 길이를 '자유 계수' 라 부른다. 출처 'Rank of Rⁿ' 은 Rⁿ 의 rank 가 n 이고 R 의 rank 가 1 이라고 적는다(15078–15079). (4)의 (i)이다. 출처의 주의(15138–15139)는 모든 양의 정수 n, m 에서 Sⁿ 과 Sᵐ 이 동형인 환 S 가 있다고 적는다. 출처 'Uniqueness of Rank over Commutative Rings' 는 1 ≠ 0 인 가환환 위의 자유 가군의 두 기저의 크기가 같다고 진술한다(15160–15164). 그 증명은 두 기저가 유한하다고 하고(15170), 체에서의 경우를 뒤의 정리 thm-dimension 으로 미루어 받아들이며(15174–15175), thm-all-ideals-contained-in-maximal-ideal(12274–, 그 증명은 초른 보조정리 lem-zorn 을 쓴다 12285)로 극대 아이디얼 𝔪 을 잡고(15179) R/𝔪 위로 옮긴다. 그 뒤로는 극대 아이디얼을 I 로 적고(15184–15207), 유도된 준동형을 'Lemma' 와 빈 상호 참조로 가리키며(15184, 15186), Rⁿ/IRⁿ ≅ (R/I)ⁿ 를 다시 보이면서 g 가 R/I-선형이라는 것을 독자에게 맡긴다(15191–15202). 같은 동형을 진술한 'Rⁿ/IRⁿ ≅ (R/I)ⁿ' 은 증명 자리에 웹 주소 하나만 있다(15153). 이 항목은 정역에서만 진술하고, 극대 아이디얼 대신 분수체로 옮겨 Dⁿ 의 열을 행렬로 다룬다. 출처의 마지막 주의(15214–15215)는 영환 위의 영가군에서 공집합과 {0} 이 모두 기저라고 적는다. 정역은 0 ≠ 1 이므로 영환이 아니다. 출처는 17422 에서 구조 정리의 r 을 'free rank' 라 부르고, 절 끝의 요약(15255–15256)은 두 기저의 크기가 같으므로 rank 가 정해지고 rank n 인 자유 가군이 Rⁿ 과 동형이라고 적는다. (4)의 (i)의 마지막 문장이다. 반례 '길이가 자유 계수와 같은 일차독립인 열이 기저가 아닌 예' 는 출처 '{3} Linearly Independent in ℤ'(exe-3-linearly-independent-in-z, 14682–14689)가 {3} 이 일차독립이지만 ℤ 를 생성하지 않는다고 적는 것과 같은 발상이고, 수 3 을 2 로 바꾼 것이다. (3)의 'Dᵐ ≅ Dⁿ 이면 m = n' 은 자격시험 문제 June 2020 Section II 'Problem 5 (*)' 의 첫 물음(가환환 R 에서 Rᵐ ≅ Rⁿ 이면 m = n, 26401)을 정역에 쓴 것과 같다. (2)의 (ii)와 확인 질문 '$\\mathbb{Z}$-가군 $\\mathbb{Z}^3$을 생성하는 길이 $2$인 열이 있는가?' 는 전사 준동형 Rᵐ → Rⁿ 이 있으면 m ≥ n 이라는 자격시험 문제 January 2021 Section II 'Problem 6'(25932–25965)과 같은 발상이다. 같은 물음이 탐구 exe-surjective-dimension(15864–15890)과 June 2011 Section III 'Problem 11'(32482–32509)에도 있는데, 둘 다 진술은 'm ≤ n' 으로 적고 exe-surjective-dimension 의 풀이는 m ≥ n 으로 끝난다(15887). (4)의 (iii)의 '자유 가군의 직합은 자유 가군이다' 는 Bases 소절의 연습문제(14864–14870)와 같은 진술이다. (4)의 (iv)는 표 'Modules vs. Vector Spaces' 가 Rank 와 Dimension 을 한 줄에 맞세우는 것(15295–15314)과 같은 대응이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[integral-domain|정역]]이고, $F = \operatorname{Frac} D$가 [[field-of-fractions|분수체]]이며, $\iota = \iota_D : D \to F$가 그 항목의 (5)의 단사인 환 준동형이라 하자. $D$-가군, 일차독립, 생성, 기저, 좌표 동형사상 $C_{\mathcal{B}}$는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이고, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것이다. $R^n$($n \ge 0$)과 직합 $\bigoplus$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것, $\cong$은 [[module-homomorphism|가군 준동형]]의 것이다. $x \in D^n$을 성분마다 $\iota$로 옮긴 $F^n$의 원소 $\iota(x)$는 [[matrix-over-a-ring|가환환 위의 행렬]]의 (6)의 것이고, $F^n$은 그 항목의 (1)의 (v)에 의해 $F$ 위의 벡터공간이다. $F^n$의 열이 $F$ 위에서 일차독립인 것과 생성하는 것은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 뜻이다.

1. (분수체로 옮기기) $n$이 자연수이고 $x_1, \dots, x_m$이 $D^n$의 원소의 열이며($m \ge 0$), $\iota(x_1), \dots, \iota(x_m)$이 $k$번째 항이 $\iota(x_k)$인 $F^n$의 원소의 열이라 하자.
   - (i) $x_1, \dots, x_m$이 $D$ 위에서 일차독립인 것은 정확히 $\iota(x_1), \dots, \iota(x_m)$이 $F$ 위에서 일차독립일 때이다.
   - (ii) $x_1, \dots, x_m$이 $D^n$을 생성하면 $\iota(x_1), \dots, \iota(x_m)$은 $F^n$을 생성한다.
2. (길이의 비교) $M$이 $D$-가군이고 $n \ge 0$이며 $M$에 길이 $n$인 기저가 있다고 하자. $x_1, \dots, x_m$은 $M$의 원소의 열이다($m \ge 0$).
   - (i) $x_1, \dots, x_m$이 일차독립이면 $m \le n$이다.
   - (ii) $x_1, \dots, x_m$이 $M$을 생성하면 $n \le m$이다.
   - (iii) $m = n$이고 $x_1, \dots, x_m$이 $M$을 생성하면 $x_1, \dots, x_m$은 $M$의 기저이다.
3. (자유 계수) $M$이 자유 $D$-가군이면 $M$의 기저의 길이는 모두 같다. 이 길이를 $M$의 **자유 계수**(rank)라 한다. $m$, $n$이 $0$ 이상인 정수이면, $D^m \cong D^n$인 것은 정확히 $m = n$일 때이다.
4. (성질)
   - (i) $0$ 이상인 정수 $n$에 대하여 $D^n$의 자유 계수는 $n$이다. 영가군의 자유 계수는 $0$이고, [[module|가군]]의 (3)의 (i)로 본 $D$-가군 $D$의 자유 계수는 $1$이다. 자유 $D$-가군 $M$의 자유 계수가 $r$인 것은 정확히 $M \cong D^r$일 때이다.
   - (ii) $M$이 자유 $D$-가군이고 $M \cong M'$이면 $M'$은 자유 가군이고 자유 계수가 $M$과 같다. 두 자유 $D$-가군이 동형인 것은 정확히 자유 계수가 같을 때이다.
   - (iii) $p$가 $0$ 이상인 정수이고 $M_1, \dots, M_p$가 자유 $D$-가군의 열이며 각 $M_k$의 자유 계수가 $d_k$이면, $\bigoplus_{k=1}^{p} M_k$는 자유 가군이고 그 자유 계수는 $d_1 + \cdots + d_p$이다. $M$이 부분가군 $N_1, \dots, N_p$의 내부 직합이고 각 $N_k$가 자유 계수 $d_k$인 자유 가군이면, $M$은 자유 가군이고 그 자유 계수는 $d_1 + \cdots + d_p$이다.
   - (iv) $D$가 [[field|체]]이면, 자유 $D$-가군 $M$의 자유 계수는 [[dimension-over-a-field|체 위의 차원]]의 $\dim_D M$이다.
:::

:::english
Let $D$ be an integral domain, $F = \operatorname{Frac} D$ its field of fractions, and $\iota = \iota_D : D \to F$ the injective ring homomorphism of (5) of that entry. $D$-modules, linear independence, generating, bases and the coordinate isomorphism $C_{\mathcal{B}}$ are those of the entry on linear independence and bases in modules, and free modules are those of the entry on free modules. $R^n$ ($n \ge 0$) and direct sums $\bigoplus$ are those of the entry on finite direct sums of modules, internal direct sums those of the entry on internal direct sums, and $\cong$ that of the entry on module homomorphisms. For $x \in D^n$, $\iota(x) \in F^n$ is obtained by applying $\iota$ entrywise as in (6) of the entry on matrices over a commutative ring, and $F^n$ is a vector space over $F$ by (1)(v) of that entry. Linear independence and spanning of sequences in $F^n$ over $F$ are in the sense of the entry on span and linear independence over a field.

1. (Passing to the field of fractions) Let $n$ be a natural number, $x_1, \dots, x_m$ a sequence of elements of $D^n$ ($m \ge 0$), and $\iota(x_1), \dots, \iota(x_m)$ the sequence in $F^n$ whose $k$-th term is $\iota(x_k)$.
   - (i) $x_1, \dots, x_m$ is linearly independent over $D$ exactly when $\iota(x_1), \dots, \iota(x_m)$ is linearly independent over $F$.
   - (ii) If $x_1, \dots, x_m$ generates $D^n$, then $\iota(x_1), \dots, \iota(x_m)$ spans $F^n$.
2. (Comparing lengths) Let $M$ be a $D$-module that has a basis of length $n \ge 0$, and let $x_1, \dots, x_m$ be a sequence of elements of $M$ ($m \ge 0$).
   - (i) If $x_1, \dots, x_m$ is linearly independent, then $m \le n$.
   - (ii) If $x_1, \dots, x_m$ generates $M$, then $n \le m$.
   - (iii) If $m = n$ and $x_1, \dots, x_m$ generates $M$, then $x_1, \dots, x_m$ is a basis of $M$.
3. (Rank) If $M$ is a free $D$-module, all bases of $M$ have the same length. This length is called the **rank** of $M$. For integers $m, n \ge 0$, $D^m \cong D^n$ exactly when $m = n$.
4. (Properties)
   - (i) For an integer $n \ge 0$ the rank of $D^n$ is $n$. The rank of a zero module is $0$, and the rank of the $D$-module $D$ (by (3)(i) of the entry on modules) is $1$. A free $D$-module $M$ has rank $r$ exactly when $M \cong D^r$.
   - (ii) If $M$ is a free $D$-module and $M \cong M'$, then $M'$ is free of the same rank as $M$. Two free $D$-modules are isomorphic exactly when they have the same rank.
   - (iii) Let $p$ be an integer $\ge 0$ and $M_1, \dots, M_p$ a sequence of free $D$-modules, where $M_k$ has rank $d_k$. Then $\bigoplus_{k=1}^{p} M_k$ is free of rank $d_1 + \cdots + d_p$. If $M$ is the internal direct sum of submodules $N_1, \dots, N_p$ and each $N_k$ is free of rank $d_k$, then $M$ is free of rank $d_1 + \cdots + d_p$.
   - (iv) If $D$ is a field, the rank of a free $D$-module $M$ is $\dim_D M$ of the entry on dimension over a field.
:::

## 직관

벡터공간에서는 기저의 길이가 차원 하나로 정해집니다. 정역 $D$ 위의 가군에서도 같은 일이 일어나는 까닭은, $D$의 원소를 분수체 $F$의 원소로 보면 $D^n$이 $F^n$ 안에 들어가고, 이렇게 옮겨도 일차독립이 깨지지 않기 때문입니다((1)의 (i)). $F$ 위에서 일차관계가 하나 있으면 분모를 모두 곱해 없애 $D$ 위의 일차관계를 얻습니다. 그래서 길이 $n$인 기저가 있는 $D$-가군에서 일차독립인 열의 길이는 벡터공간 $F^n$의 차원 $n$을 넘을 수 없습니다.

거꾸로 생성은 한쪽으로만 옮겨집니다((1)의 (ii)). $\mathbb{Z}$에서 열 $2$는 $\mathbb{Z}$를 생성하지 않지만, 분수체 $\operatorname{Frac} \mathbb{Z}$에서 $\iota(2)$는 가역원이므로 $\operatorname{Frac} \mathbb{Z}$를 생성합니다. 그래서 길이 $n$인 일차독립인 열은 기저가 아닐 수 있지만, 길이 $n$인 생성하는 열은 기저입니다((2)의 (iii)). 여기서는 생성하는 열을 $F$로 옮겨 정사각행렬을 만들고, 체 위에서 "열이 생성하면 일차독립"이라는 것을 $D$로 되돌립니다.

## 증명

:::idea
$D^n$의 열 $x_1, \dots, x_m$을 $k$번째 열이 $x_k$인 행렬 $X$로 두면 일차결합 $\sum_k r_k x_k$는 $Xr$이다. 성분마다 $\iota$로 옮긴 행렬 $\iota(X)$에 대하여 $\iota(Xr) = \iota(X)\iota(r)$이므로, $D$ 위의 문제를 체 $F$ 위의 행렬과 차원의 문제로 옮길 수 있다. 일반 가군 $M$은 좌표 동형사상으로 $D^n$에 옮긴다.
:::

:::hint
(1)의 (i)의 앞 방향은 $\iota(X)z = 0$인 $z \in F^m$에 [[common-denominator-in-field-of-fractions|분수체에서의 공분모]]의 (1)을 써서, $\iota(d)z = \iota(r)$인 $d \ne 0$과 $r \in D^m$을 얻는다.
:::

:::proof
**1의 증명.** $m = 0$이면 두 열은 빈 열이고 둘 다 일차독립이다(가군의 일차독립과 기저의 (4)의 (i), 체 위의 생성과 일차독립의 일차독립의 정의). 또 $m = 0$이면 $\operatorname{span}_D$는 $\{0\}$인데 $D$에서 $1 \ne 0$이므로 $e_1 \ne 0$이고 $D^n \ne \{0\}$이다. 따라서 (ii)의 가정이 성립하지 않는다. 이제 $m \ge 1$이라 하자.

[[matrix-over-a-ring|가환환 위의 행렬]]의 (3)에 의해 $k$번째 열이 $x_k$인 $X \in M_{n \times m}(D)$가 있다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)에 의해 모든 $r \in D^m$에서 $Xr = \sum_{k=1}^{m} r_k x_k$이다. 행렬의 (6)에 의해 $\iota(X)$의 $k$번째 열은 $\iota(x_k)$이므로, 같은 (1)을 체 $F$ 위에서 쓰면 모든 $z \in F^m$에서 $\iota(X)z = \sum_{k=1}^{m} z_k\,\iota(x_k)$이다. [[field-of-fractions|분수체]]의 (5)에 의해 $\iota$는 단사인 환 준동형이고 $\iota(1) = 1$이므로, 행렬의 곱의 (6)과 행렬의 (6)의 (ii)–(iv)에 의해
$$
\iota(Xr) = \iota(X)\iota(r), \quad \iota(0) = 0
$$
이고 $\iota(y) = \iota(y')$이면 $y = y'$이다.

(i) $\iota(x_1), \dots, \iota(x_m)$이 $F$ 위에서 일차독립이고 $r \in D^m$, $Xr = 0$이라 하자. $\iota(X)\iota(r) = \iota(0) = 0$이므로 모든 $k$에서 $\iota(r_k) = 0 = \iota(0)$이고, $\iota$가 단사이므로 $r_k = 0$이다. 따라서 $x_1, \dots, x_m$은 일차독립이다.

거꾸로 $x_1, \dots, x_m$이 $D$ 위에서 일차독립이고 $z \in F^m$, $\iota(X)z = 0$이라 하자. [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)에 의해 $(F, \iota)$는 $D$의 분수체 꼴의 쌍이므로, [[common-denominator-in-field-of-fractions|분수체에서의 공분모]]의 (1)에 의해 $d \ne 0$이고 모든 $k$에서 $\iota(d)z_k \in \iota(D)$인 $d \in D$가 있다. $\iota$가 단사이므로 각 $k$에서 $\iota(r_k) = \iota(d)z_k$인 $r_k \in D$가 꼭 하나 있고, 이렇게 정한 $r \in D^m$은 $\iota(r) = \iota(d)z$이다. 행렬의 곱의 (2)에 의해
$$
\begin{aligned}
\iota(Xr) &= \iota(X)\bigl(\iota(d)z\bigr) \\
&= \iota(d)\bigl(\iota(X)z\bigr) = 0 = \iota(0)
\end{aligned}
$$
이므로 $Xr = 0$이고, $x_1, \dots, x_m$이 일차독립이므로 $r = 0$이다. 따라서 $\iota(d)z = \iota(0) = 0$이다. $d \ne 0$이고 $\iota$가 단사이므로 $\iota(d) \ne 0$이고, 체 $F$에서 $z = \iota(d)^{-1}(\iota(d)z) = 0$이다. 따라서 $\iota(x_1), \dots, \iota(x_m)$은 $F$ 위에서 일차독립이다.

(ii) $j \in \{1, \dots, n\}$이면 $e_j \in D^n$이 $x_1, \dots, x_m$의 일차결합이므로 $e_j = Xr$인 $r \in D^m$이 있고, 행렬의 (6)의 (iii)에 의해
$$
\begin{aligned}
e_j &= \iota(e_j) = \iota(X)\iota(r) \\
&\in \operatorname{span}_F\bigl(\iota(x_1), \dots, \iota(x_m)\bigr)
\end{aligned}
$$
이다. [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)에 의해 $e_1, \dots, e_n$은 $F^n$을 생성하므로, 체 위의 생성과 일차독립의 (2)의 (iii)에 의해 $F^n \subseteq \operatorname{span}_F(\iota(x_1), \dots, \iota(x_m))$이다. 반대쪽 포함은 생성의 정의이다.

**2의 증명.** $n = 0$이면 가군의 일차독립과 기저의 (4)의 (i)에 의해 $M$은 영가군이다. 그때 $m \ge 1$인 열은 항이 $0$이므로 같은 항목의 (4)의 (iii)에 의해 일차종속이고, 따라서 (i)이 성립한다. (ii)는 $0 \le m$이므로 성립한다. (iii)에서 $m = 0$이고 빈 열은 영가군의 기저이다(같은 항목의 (4)의 (i)).

$n \ge 1$이라 하자. $\mathcal{B}$를 $M$의 길이 $n$인 기저라 하면 같은 항목의 (3)과 [[module-homomorphism|가군 준동형]]의 (4)의 (i)에 의해 $\varphi = C_{\mathcal{B}}^{-1} : M \to D^n$은 동형사상이다. $y_k = \varphi(x_k)$로 둔다.

(i) 가군의 일차독립과 기저의 (6)의 (ii)에 의해 $y_1, \dots, y_m$은 일차독립이고, (1)의 (i)에 의해 $\iota(y_1), \dots, \iota(y_m)$은 $F$ 위에서 일차독립이다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $F^n$은 $n$차원이므로 같은 항목의 (5)의 (i)에 의해 $m \le n$이다.

(ii) 같은 (6)의 (iii)에 의해 $y_1, \dots, y_m$은 $D^n$을 생성하고, (1)의 (ii)에 의해 $\iota(y_1), \dots, \iota(y_m)$은 $F^n$을 생성한다. 체 위의 차원의 (5)의 (ii)에 의해 $n \le m$이다.

(iii) (ii)의 증명과 같이 $\iota(y_1), \dots, \iota(y_n)$은 $F^n$을 생성한다. 행렬의 (3)에 의해 $k$번째 열이 $\iota(y_k)$인 $A \in M_{n \times n}(F)$가 있고, [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)의 (사)에서 (바)로 가는 방향에 의해 $\iota(y_1), \dots, \iota(y_n)$은 일차독립이다. (1)의 (i)에 의해 $y_1, \dots, y_n$은 $D$ 위에서 일차독립이고, $\varphi(x_k) = y_k$이므로 가군의 일차독립과 기저의 (6)의 (i)에 의해 $x_1, \dots, x_n$도 일차독립이다. 이 열은 $M$을 생성하므로 $M$의 기저이다.

**3의 증명.** 길이 $n$인 열과 길이 $m$인 열이 모두 $M$의 기저이면, 길이 $m$인 기저는 일차독립이므로 (2)의 (i)에 의해 $m \le n$이고, 같은 까닭으로 $n \le m$이다. 따라서 $m = n$이다.

$m = n$이면 가군 준동형의 (4)의 (iii)에 의해 $D^m \cong D^n$이다. 거꾸로 $\psi : D^m \to D^n$이 동형사상이라 하자. 가군의 일차독립과 기저의 (5)에 의해 $D^m$에는 길이 $m$인 기저가 있고, 같은 항목의 (6)의 (iv)에 의해 그 상은 $D^n$의 길이 $m$인 기저이다. 같은 (5)에 의해 $D^n$에는 길이 $n$인 기저도 있으므로, 앞 문단에 의해 $m = n$이다.

**4의 증명.** (i) 가군의 일차독립과 기저의 (5)에 의해 $D^n$은 길이 $n$인 기저를 갖고, 같은 항목의 (4)의 (i), (ii)에 의해 영가군과 $D$-가군 $D$는 각각 길이 $0$, $1$인 기저를 갖는다. 같은 항목의 (6)의 (v)에 의해 $M$에 길이 $r$인 기저가 있는 것은 정확히 $D^r \cong M$일 때이고, 가군 준동형의 (4)의 (iii)에 의해 이것은 $M \cong D^r$과 같다.

(ii) $\psi : M \to M'$이 동형사상이고 $\mathcal{B}$가 $M$의 길이 $r$인 기저이면, 가군의 일차독립과 기저의 (6)의 (iv)에 의해 $\mathcal{B}$의 상은 $M'$의 길이 $r$인 기저이다. 따라서 $M'$은 자유 가군이고 (3)에 의해 그 자유 계수는 $r$이다. 두 자유 가군의 자유 계수가 같으면 [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 동형이다.

(iii) (3)에 의해 각 $M_k$에는 길이 $d_k$인 기저가 있으므로, 자유 가군과 기저의 보편 성질의 (4)에 의해 $\bigoplus_{k=1}^{p} M_k$에 길이 $d_1 + \cdots + d_p$인 기저가 있다. 같은 까닭으로 각 $N_k$에 길이 $d_k$인 기저가 있으므로, 가군의 일차독립과 기저의 (8)의 (iv)의 마지막 문장에 의해 $M$에 길이 $d_1 + \cdots + d_p$인 기저가 있다. 두 경우 모두 (3)에 의해 자유 계수는 이 길이이다.

(iv) $D$가 체이면 [[field|가역원과 체]]의 (3)에 의해 정역이므로 자유 계수가 정해지고, 자유 가군과 기저의 보편 성질의 (6)에 의해 $M$의 기저의 길이는 모두 $\dim_D M$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$에서 길이 $3$인 열은 일차종속이다]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $(1, 2)$, $(3, 4)$, $(5, 6)$을 보자. (2)의 (i)에 의해 길이 $3 > 2$인 열은 일차종속이다. 실제 관계는 분수체 위에서 찾은 관계의 분모를 없애 얻는다. $(5, 6) = -(1, 2) + 2(3, 4)$이므로 $1 \cdot (1, 2) - 2 \cdot (3, 4) + 1 \cdot (5, 6) = (0, 0)$이다.
:::

:::example[$\mathbb{Z}$-가군 $\mathbb{Z}^2 \oplus \mathbb{Z}$의 자유 계수]
(4)의 (i)과 (iii)에 의해 $\mathbb{Z}^2 \oplus \mathbb{Z}$는 자유 계수 $2 + 1 = 3$인 자유 가군이고, (4)의 (i)에 의해 $\mathbb{Z}^3$과 동형이다. (3)에 의해 $\mathbb{Z}^2$나 $\mathbb{Z}^4$와는 동형이 아니다.
:::

:::counterexample[길이가 자유 계수와 같은 일차독립인 열이 기저가 아닌 예]
$\mathbb{Z}$-가군 $\mathbb{Z}$의 자유 계수는 $1$이다. 길이 $1$인 열 $2$는 $\operatorname{Ann}_{\mathbb{Z}}(2) = \{0\}$이므로 일차독립이지만, 생성하는 부분가군이 $2\mathbb{Z}$이므로 기저가 아니다. 체 위에서는 길이가 차원과 같은 일차독립인 열이 늘 기저이지만, (2)의 (iii)의 "생성하면 기저"를 "일차독립이면 기저"로 바꿀 수는 없다. $\mathbb{Z}^1$의 $2e_1$도 같은 까닭으로 $\mathbb{Z}^1$을 생성하지 않지만 $\iota(2e_1) = \iota(2)e_1$은 $\iota(2)$가 $\operatorname{Frac} \mathbb{Z}$의 가역원이므로 $(\operatorname{Frac} \mathbb{Z})^1$을 생성하고, 따라서, (1)의 (ii)의 거꾸로도 성립하지 않는다.
:::

## 역사와 맥락

출처는 극대 아이디얼 $\mathfrak{m}$로 나눈 체 $R/\mathfrak{m}$ 위로 옮겨 일반 가환환에서 기저의 크기가 같다는 것을 증명합니다. 출처가 극대 아이디얼을 얻는 정리는 초른 보조정리로 증명되고, 이 사이트는 선택 공리와 그와 같은 힘을 가진 도구를 쓰지 않습니다. 정역에서는 분수체가 선택 없이 직접 만들어지므로 그 길로 갑니다. 일반 가환환 위의 자유 계수와, 가환이 아닌 환에서 $S^m \cong S^n$($m \ne n$)이 일어나는 예는 다루지 않습니다.

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}^3$을 생성하는 길이 $2$인 열이 있는가?]
없다. (2)의 (ii)에 의해 $\mathbb{Z}^3$을 생성하는 열의 길이는 $3$ 이상이다.
:::

:::check[$\mathbb{Z}^2$에서 $(2, 1)$, $(3, 2)$가 $\mathbb{Z}^2$를 생성한다면, 기저라는 것을 계산 없이 말할 수 있는가?]
그렇다. 길이가 자유 계수 $2$와 같은 생성하는 열이므로 (2)의 (iii)에 의해 기저이다. 실제로 $(1, 0) = 2(2, 1) - (3, 2)$, $(0, 1) = -3(2, 1) + 2(3, 2)$이므로 생성한다.
:::

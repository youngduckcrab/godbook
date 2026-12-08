---
title: 자유 가군과 기저의 보편 성질
title_en: Free Modules and the Universal Property of a Basis
aliases: [자유 가군, 자유 R-가군, 기저의 보편 성질, 자유 가군의 보편 성질, free module, universal property of free modules]
kind: theorem
field: ring-theory
msc: ["13C10"]
level: undergrad
summary: 유한한 길이의 기저가 있는 가군을 자유 가군이라 한다. 자유 가군은 정확히 어떤 Rⁿ과 동형인 가군이다. 기저 b₁, …, bₙ에서 다른 가군으로 가는 준동형은 기저의 값을 마음대로 정하면 하나로 정해지고, 두 준동형이 생성원에서 같으면 같다. 자유 가군의 유한 직합은 자유 가군이고, 영가군이 아닌 자유 가군의 소멸 아이디얼은 {0}이며, 체 위에서는 유한생성 가군이 모두 자유 가군이다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, mathematical-induction, field, finite-sums-in-a-ring, module, modules-vector-spaces-and-abelian-groups, dimension-over-a-field, submodule, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, module-homomorphism-examples, cyclic-module-and-annihilator, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Free Modules 절의 Bases 소절: 'Basis and Free Module'(def-basis-free-mod), source/main.ptx:14809–14818; 'Free Modules'(ex-free-modules), 14824–14862; 연습문제 14864–14870; 'Every Module over a Field is Free', 14898–14905; 'UMP for Free R-Modules'(thm-ump-for-free-modules), 14951–14998; 주의 15000–15004. Rank 소절: 'Free Modules with Equal Basis Elements Isomorphic'(cor-free-modules-with-equal-basis-elements-isomorphic), 15096–15122; 'M ≅ Rⁿ as R-modules'(ex-mcong-rn-as-r-modules), 15124–15134; 주의 15212–15217"
    checked: original
    note: "출처는 기저가 있는 가군을 자유 가군이라 하며 기저의 크기를 제한하지 않는다(14809–14818). 이 항목은 유한한 길이의 기저가 있는 가군만 자유 가군이라 부른다. 출처의 보편 성질 'UMP for Free R-Modules' 는 기저 B 에서 N 으로의 함수 j 를 늘이는 준동형이 하나뿐이라는 것이고(14951–14998), 이 항목의 (2)이다. 그 진술은 결론을 'φ(b) = φ(b) for all b ∈ B' 로 적고(14956), 존재 증명이 얻는 것은 f(y) = j(y) 이다(14985). 증명은 φ 로 정의한 함수를 준동형이라 보이는 대목에서 f 라 부르고(14974, 14985), 유일성 대목에서도 가정을 'ϕ(b) = ϕ(b)' 로 적는다(14990). 바로 뒤의 주의는 유일성에는 B 가 M 을 생성한다는 것만 쓰인다고 적는다(15002). 이 항목의 (3)이다. 'Free Modules with Equal Basis Elements Isomorphic' 은 크기가 같은 기저를 갖는 두 자유 가군이 동형이라고 진술하고(15099) 보편 성질로 서로 역인 두 준동형을 만든다. 그 증명은 기저 사이의 전단사를 'j : M → N' 으로(15111), 준동형의 조건을 'φ = j(a)' 로(15112), 항등사상을 'id_n' 으로(15118) 적는다. 이 항목은 (1)을 기저의 좌표 동형사상으로 증명한다. 'M ≅ Rⁿ as R-modules' 는 길이 n 인 기저가 있는 자유 가군이 Rⁿ 과 동형이라고 적는다(15126–15127). 'Free Modules' 는 영가군, R, Rⁿ 이 자유 가군이라고 적고(14824–14847), I 가 0 도 R 도 아닌 아이디얼이면 R/I 가 자유 가군이 아니라고 적는다(14853–14857). 바로 뒤의 연습문제는 '자유 가군의 직합은 자유 가군이다' 이다(14867). 이 항목의 (4)이다. 연습 'Every Module over a Field is Free' 의 본문은 '모든 R-가군이 자유 가군이면 R 은 체이다'를 묻는다(14898–14905). (6)은 그 반대쪽을 유한생성 가군에 대해 적은 것이다. 출처의 주의(15212–15217)는 영환 위의 영가군에서 공집합과 {0} 이 모두 기저라고 적는다. 이 사이트의 단위원을 갖는 환은 0 ≠ 1 이므로 영환이 아니다. 'Free Modules' 의 R/I 에 대한 논증은 I ≠ 0 이면 R/I 의 공집합이 아닌 부분집합이 모두 일차종속이라는 것을 쓴다(14853–14857). R/I 의 소멸 아이디얼이 I 를 품으므로, 이 항목의 (5)를 R/I 에 쓴 것과 같은 결론이다. 반례 '생성원의 값을 마음대로 정할 수 없는 예' 의 마지막 문장은 그 결론을 R = ℤ, I = 6ℤ 에 쓴 것이고, 확인 질문 '$\\mathbb{Z}$-가군 $\\mathbb{Z} \\oplus \\mathbb{Z}_2$는 자유 가군인가?' 도 0 이 아닌 정수가 소멸시키는 영이 아닌 원소로 자유 가군이 아님을 보이는 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$, $N$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. 일차결합 사상, 일차독립, 기저, 좌표 동형사상 $C_{\mathcal{B}}$, 좌표벡터 $[x]_{\mathcal{B}}$, 표준기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다. $R^n$($n \ge 0$)과 직합 $\bigoplus$, 포함 $\iota_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]]의 것, 생성과 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, $\operatorname{Ann}_R$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다. 아래에서 $n$은 $0$ 이상인 정수이다.

**정의.** $R$-가군 $M$이 **자유 가군**(free module)인 것은 정확히 $0$ 이상인 정수 $n$과 길이 $n$인 $M$의 기저가 있을 때이다. 이 사이트는 유한한 길이의 기저만 다룬다.

1. (자유 가군과 $R^n$) $M$에 길이 $n$인 기저가 있는 것은 정확히 $R^n \cong M$일 때이다. 따라서 $M$이 자유 가군인 것은 정확히 어떤 $n \ge 0$에서 $R^n \cong M$일 때이다. $R^n$, [[module|가군]]의 (3)의 (i)로 본 $R$, 영가군은 자유 가군이다. 자유 가군과 동형인 가군은 자유 가군이고, 길이가 같은 기저를 갖는 두 자유 가군은 동형이다.
2. (기저의 보편 성질) $\mathcal{B} = b_1, \dots, b_n$이 $M$의 기저이고 $y_1, \dots, y_n$이 $N$의 원소의 열이라 하자. 모든 $k$에서 $f(b_k) = y_k$인 $R$-준동형 $f : M \to N$이 정확히 하나 있고, 그것은 모든 $x \in M$에서
   $$
   f(x) = \sum_{k=1}^{n} r_k y_k, \quad r = [x]_{\mathcal{B}}
   $$
   이다. 이 $f$가 전사인 것은 정확히 $y_1, \dots, y_n$이 $N$을 생성할 때이고, 단사인 것은 정확히 $y_1, \dots, y_n$이 일차독립일 때이며, 동형사상인 것은 정확히 $y_1, \dots, y_n$이 $N$의 기저일 때이다.
3. (생성원에서 같으면 같다) $x_1, \dots, x_n$이 $M$을 생성하고 $f, g : M \to N$이 $R$-준동형이며 모든 $k$에서 $f(x_k) = g(x_k)$이면 $f = g$이다.
4. (직합) $p$가 $0$ 이상인 정수이고 $M_1, \dots, M_p$가 $R$-가군의 열이며, $0$ 이상인 정수의 열 $d_1, \dots, d_p$가 있어 모든 $k$에서 $M_k$에 길이 $d_k$인 기저가 있다고 하자. 그러면 $\bigoplus_{k=1}^{p} M_k$에 길이 $d_1 + \cdots + d_p$인 기저가 있고, 따라서 자유 가군이다. 특히 $b_1, \dots, b_m$이 $M$의 기저이고 $b'_1, \dots, b'_{m'}$이 $M'$의 기저이면, $\iota_1(b_1), \dots, \iota_1(b_m)$과 $\iota_2(b'_1), \dots, \iota_2(b'_{m'})$을 이어 붙인 열은 $M \oplus M'$의 기저이다. $M$이 두 부분가군 $N_1$, $N_2$의 내부 직합이고 $N_1$, $N_2$가 자유 가군이면 $M$도 자유 가군이다.
5. (소멸 아이디얼) $M$이 영가군이 아닌 자유 가군이면 $\operatorname{Ann}_R(M) = \{0\}$이다. 더 자세히, $M$의 기저의 항 $b_k$는 모두 $\operatorname{Ann}_R(b_k) = \{0\}$이다.
6. (체 위에서) $R$가 [[field|체]] $F$이면, $F$-가군 $M$이 자유 가군인 것은 정확히 $M$이 유한생성 가군일 때이고, 또 정확히 $M$이 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 유한차원일 때이다. 그때 $M$의 기저의 길이는 모두 $\dim_F M$이다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$, $N$ $R$-modules in the sense of the entry on modules. Linear combination maps, linear independence, bases, the coordinate isomorphism $C_{\mathcal{B}}$, coordinate vectors $[x]_{\mathcal{B}}$ and standard bases are those of the entry on linear independence and bases in modules. $R^n$ ($n \ge 0$), direct sums $\bigoplus$ and inclusions $\iota_k$ are those of the entry on finite direct sums of modules, and internal direct sums are those of the entry on internal direct sums of submodules. $R$-homomorphisms, isomorphisms and $\cong$ are those of the entry on module homomorphisms; generating and finite generation are those of the entry on generated submodules; $\operatorname{Ann}_R$ is that of the entry on cyclic modules and annihilators. Below, $n$ is an integer $\ge 0$.

**Definition.** An $R$-module $M$ is **free** exactly when there are an integer $n \ge 0$ and a basis of $M$ of length $n$. This site deals only with bases of finite length.

1. (Free modules and $R^n$) $M$ has a basis of length $n$ exactly when $R^n \cong M$. Hence $M$ is free exactly when $R^n \cong M$ for some $n \ge 0$. $R^n$, $R$ (by (3)(i) of the entry on modules) and zero modules are free. A module isomorphic to a free module is free, and two free modules having bases of the same length are isomorphic.
2. (Universal property of a basis) Let $\mathcal{B} = b_1, \dots, b_n$ be a basis of $M$ and $y_1, \dots, y_n$ a sequence of elements of $N$. There is exactly one $R$-homomorphism $f : M \to N$ with $f(b_k) = y_k$ for all $k$, namely $f(x) = \sum_{k=1}^{n} r_k y_k$ with $r = [x]_{\mathcal{B}}$. This $f$ is surjective exactly when $y_1, \dots, y_n$ generates $N$, injective exactly when $y_1, \dots, y_n$ is linearly independent, and an isomorphism exactly when $y_1, \dots, y_n$ is a basis of $N$.
3. (Equal on generators implies equal) If $x_1, \dots, x_n$ generates $M$ and $f, g : M \to N$ are $R$-homomorphisms with $f(x_k) = g(x_k)$ for all $k$, then $f = g$.
4. (Direct sums) Let $p$ be an integer $\ge 0$, $M_1, \dots, M_p$ a sequence of $R$-modules, and suppose there is a sequence $d_1, \dots, d_p$ of integers $\ge 0$ such that $M_k$ has a basis of length $d_k$ for all $k$. Then $\bigoplus_{k=1}^{p} M_k$ has a basis of length $d_1 + \cdots + d_p$, and hence is free. In particular, if $b_1, \dots, b_m$ is a basis of $M$ and $b'_1, \dots, b'_{m'}$ is a basis of $M'$, the concatenation of $\iota_1(b_1), \dots, \iota_1(b_m)$ and $\iota_2(b'_1), \dots, \iota_2(b'_{m'})$ is a basis of $M \oplus M'$. If $M$ is the internal direct sum of two submodules $N_1$, $N_2$ and $N_1$, $N_2$ are free, then $M$ is free.
5. (Annihilators) If $M$ is a free module that is not a zero module, then $\operatorname{Ann}_R(M) = \{0\}$. More precisely, every term $b_k$ of a basis of $M$ satisfies $\operatorname{Ann}_R(b_k) = \{0\}$.
6. (Over a field) If $R$ is a field $F$, an $F$-module $M$ is free exactly when $M$ is finitely generated, and also exactly when $M$ is finite-dimensional in the sense of the entry on dimension over a field. Then every basis of $M$ has length $\dim_F M$.
:::

## 직관

자유 가군은 기저가 있는 가군, 곧 좌표를 붙여 $R^n$과 똑같이 다룰 수 있는 가군입니다((1)). 기저가 주는 가장 쓸모 있는 성질은 (2)입니다. 기저의 원소는 서로 아무 관계도 만족하지 않으므로, 각 기저 원소를 어디로 보낼지 마음대로 정해도 준동형이 하나 생깁니다. 관계가 있는 생성원에서는 그렇지 않습니다. $\mathbb{Z}_6$의 생성원 $[1]$을 $\mathbb{Z}$의 $1$로 보내는 준동형은 없습니다. $6[1] = [0]$이 $6 \cdot 1 = 0$으로 옮겨져야 하기 때문입니다.

준동형이 생성원의 값으로 하나로 정해진다는 것((3))에는 일차독립이 필요 없습니다. 생성원의 일차결합으로 모든 원소가 쓰이고 준동형은 일차결합을 보존하기 때문입니다. 일차독립은 값을 마음대로 정해도 준동형이 "있다"는 쪽에 쓰입니다.

## 증명

:::idea
기저 $\mathcal{B}$의 좌표 동형사상 $C_{\mathcal{B}} : R^n \to M$으로 $M$을 $R^n$으로 옮기면, $R^n$에서 나가는 준동형은 [[module-homomorphism-examples|가군 준동형의 예]]의 (3)에 의해 $e_k$의 값으로 정해진다. (2)는 이것을 $C_{\mathcal{B}}^{-1}$로 다시 $M$으로 옮긴 것이다.
:::

:::hint
(4)는 $p$에 대한 귀납이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (9)의 (i)로 끝 인자를 떼어 두 가군의 직합으로 줄인다.
:::

:::proof
**1의 증명.** 앞 문장은 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (6)의 (v)이고, 둘째 문장은 자유 가군의 정의와 이것을 합친 것이다. 같은 항목의 (5)에 의해 $R^n$은 자유 가군이고, (4)의 (ii)에 의해 길이 $1$인 열 $1$이 $R$의 기저이며, (4)의 (i)에 의해 길이 $0$인 열이 영가군의 기저이다. $M$이 자유 가군이고 $\varphi : M \to M'$이 동형사상이면 같은 항목의 (6)의 (iv)에 의해 $M$의 기저의 상이 $M'$의 기저이다. 두 자유 가군 $M$, $M'$에 길이 $n$인 기저가 있으면 앞 문장에 의해 $R^n \cong M$이고 $R^n \cong M'$이므로, [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 $M \cong M'$이다.

**3의 증명.** $x \in M$이면 $x_1, \dots, x_n$이 $M$을 생성하므로 $x = \sum_{k=1}^{n} r_k x_k$인 $r \in R^n$이 있다. 가군 준동형의 (1)에 의해
$$
\begin{aligned}
f(x) &= \sum_{k=1}^{n} r_k f(x_k) \\
&= \sum_{k=1}^{n} r_k g(x_k) = g(x)
\end{aligned}
$$
이다. 가운데 등호는 [[finite-sums-in-a-ring|환의 유한 합]]의 (3)이다.

**2의 증명.** $y_1, \dots, y_n$의 일차결합 사상을 $\lambda : R^n \to N$이라 하고 $f = \lambda \circ C_{\mathcal{B}}^{-1}$로 두자. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (1)에 의해 $\lambda$는 $R$-준동형이고, 같은 항목의 (3)과 가군 준동형의 (4)의 (i)에 의해 $C_{\mathcal{B}}^{-1}$은 동형사상이므로, 가군 준동형의 (3)에 의해 $f$는 $R$-준동형이다. $f(x) = \lambda([x]_{\mathcal{B}}) = \sum_k r_k y_k$이고, $n \ge 1$이면 $[b_k]_{\mathcal{B}} = e_k$이므로 $f(b_k) = \lambda(e_k) = y_k$이다. 모든 $k$에서 $g(b_k) = y_k$인 준동형 $g$는 $\mathcal{B}$가 $M$을 생성하므로 (3)에 의해 $f$와 같다. $n = 0$이면 $M$은 영가군이고 $f$는 영 준동형뿐이다.

$C_{\mathcal{B}}^{-1}$이 전단사이므로 $f$가 전사인 것은 정확히 $\lambda$가 전사일 때이고, 단사인 것은 정확히 $\lambda$가 단사일 때이다([[function-composition|합성]]과 [[inverse-function|역함수]]: $\lambda = f \circ C_{\mathcal{B}}$). 가군의 일차독립과 기저의 (1)에 의해 $\lambda$가 전사인 것은 $y$가 $N$을 생성할 때, 단사인 것은 $y$가 일차독립일 때이다. 동형사상인 것은 둘 다일 때, 곧 $y$가 $N$의 기저일 때이다.

**4의 증명.** 먼저 두 가군의 경우를 보인다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (6)에 의해 $M \oplus M'$은 $\operatorname{Ran} \iota_1$, $\operatorname{Ran} \iota_2$의 내부 직합이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (4)에 의해 $\iota_1$은 단사인 준동형이므로 가군의 일차독립과 기저의 (6)의 (ii)에 의해 $\iota_1(b_1), \dots, \iota_1(b_m)$은 일차독립이고, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 이 열은 $\iota_1(M) = \operatorname{Ran} \iota_1$을 생성한다. 따라서 같은 항목의 (7)에 의해 이 열은 $\operatorname{Ran} \iota_1$의 기저이다. $\iota_2(b'_1), \dots, \iota_2(b'_{m'})$도 같은 까닭으로 $\operatorname{Ran} \iota_2$의 기저이므로, 같은 항목의 (8)의 (ii)에 의해 두 열을 이어 붙인 열은 $M \oplus M'$의 기저이다. 그 길이는 $m + m'$이다.

이제 $p$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $p = 0$이면 직합의 (2)에 의해 직합은 영가군이고 길이 $0$인 열이 기저이다. $p \ge 1$이고 $p - 1$에서 성립한다고 하자. 귀납 가정에 의해 처음 $p - 1$개의 직합 $D$에 길이 $s = d_1 + \cdots + d_{p-1}$인 기저가 있다. 앞 문단을 $D$와 $M_p$에 쓰면 $D \oplus M_p$에 길이 $s + d_p$인 기저가 있다. 직합의 (9)의 (i)에 의해 $\bigoplus_{k=1}^{p} M_k \cong D \oplus M_p$이므로, (1)의 동형의 성질(가군의 일차독립과 기저의 (6)의 (iv))에 의해 $\bigoplus_{k=1}^{p} M_k$에도 길이 $s + d_p$인 기저가 있다. [[finite-sums-in-a-ring|환의 유한 합]]의 (2)에 의해 $s + d_p = d_1 + \cdots + d_p$이다.

마지막 문장은 가군의 일차독립과 기저의 (8)의 (iv)를 $p = 2$에 쓴 것이다($N_1$, $N_2$는 자유 가군이므로 길이가 정해진 기저를 갖는다).

**5의 증명.** $\mathcal{B} = b_1, \dots, b_n$이 $M$의 기저이고 $r b_k = 0$이라 하자. $r e_k \in R^n$의 일차결합 사상의 값은 $\sum_j (re_k)_j b_j = r b_k = 0$이므로 $\mathcal{B}$의 일차독립에 의해 $re_k = 0$이고, 그 $k$번째 성분 $r$가 $0$이다. 따라서 $\operatorname{Ann}_R(b_k) = \{0\}$이다. $M$이 영가군이 아니면 가군의 일차독립과 기저의 (4)의 (i)에 의해 $n \ge 1$이고, [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (1)에 의해 $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(b_1) = \{0\}$이다.

**6의 증명.** $M$이 자유 가군이면 기저가 $M$을 생성하므로 유한생성 가군이다. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (5)의 (ii)에 의해 $M$이 유한생성 가군인 것은 유한차원인 것과 같다. $M$이 유한차원이면 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 체 위의 기저가 있고, 가군의 일차독립과 기저의 (9)에 의해 그것은 이 항목의 뜻에서도 기저이므로 $M$은 자유 가군이다. 같은 (9)와 체 위의 차원의 (4)에 의해 $M$의 기저의 길이는 모두 $\dim_F M$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$에서 $\mathbb{Z}_6$으로의 준동형을 기저의 값으로 정하기]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$의 기저 $b_1 = (2, 1)$, $b_2 = (1, 1)$을 쓰자. $[(a, c)]_{\mathcal{B}} = (a - c, 2c - a)$이다. (2)에 의해 $b_1$을 $[1]$, $b_2$를 $[2]$로 보내는 $\mathbb{Z}$-준동형 $f : \mathbb{Z}^2 \to \mathbb{Z}_6$이 하나 있고
$$
\begin{aligned}
f(a, c) &= (a - c)[1] + (2c - a)[2] \\
&= [3c - a]
\end{aligned}
$$
이다. 예컨대 $f(5, 3) = [4]$이고, 확인하면 $(5, 3) = 2b_1 + b_2$이므로 $2[1] + [2] = [4]$이다. $[1] = f(b_1)$이 $\mathbb{Z}_6$을 생성하므로 $f$는 전사이다.
:::

:::example[$R^2 \oplus R$의 기저]
$R^2$의 표준기저 $e_1, e_2$와 $R$의 기저 $1$을 (4)대로 옮기면 $R^2 \oplus R$의 기저 $\iota_1(e_1)$, $\iota_1(e_2)$, $\iota_2(1)$을 얻는다. 원소 $(x, c)$($x \in R^2$, $c \in R$)는 $x_1\iota_1(e_1) + x_2\iota_1(e_2) + c\,\iota_2(1)$로 쓰이므로, 이 기저에 관한 좌표벡터는 $(x_1, x_2, c) \in R^3$이다. 이것은 [[direct-sum-of-modules|가군의 유한 직합]]의 (9)의 (ii)의 동형사상 $R^2 \oplus R \to R^3$과 같은 대응이다.
:::

:::counterexample[생성원의 값을 마음대로 정할 수 없는 예]
$\mathbb{Z}$-가군 $\mathbb{Z}_6$은 $[1]$로 생성되지만, $[1]$을 $1 \in \mathbb{Z}$로 보내는 $\mathbb{Z}$-준동형 $\mathbb{Z}_6 \to \mathbb{Z}$는 없다. 그런 $f$가 있으면 $0 = f([0]) = f(6[1]) = 6f([1]) = 6$이 되기 때문이다. (2)의 존재 부분에는 기저의 일차독립이 필요하고, (5)로 보면 $\operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}_6) = 6\mathbb{Z} \ne \{0\}$이므로 $\mathbb{Z}_6$은 자유 가군이 아니다.
:::

## 역사와 맥락

출처는 기저의 크기를 제한하지 않고 무한한 기저를 갖는 자유 가군(예컨대 다항식환 $R[x]$)도 다룹니다. 이 사이트는 유한한 길이의 기저만 다루므로 여기서 "자유 가군"은 출처의 "유한한 기저를 갖는 자유 가군"입니다. 기저의 길이가 가군으로 정해지는지는 이 항목에서 다루지 않습니다. 체 위에서는 (6)이 그렇다고 말해 줍니다.

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z} \oplus \mathbb{Z}_2$는 자유 가군인가?]
아니다. 원소 $(0, [1])$은 영원이 아니지만 $2(0, [1]) = 0$이다. 자유 가군이면 기저 $b_1, \dots, b_n$으로 $(0, [1]) = \sum_k r_k b_k$이고 $\sum_k (2r_k) b_k = 0$이므로 일차독립에 의해 모든 $2r_k = 0$, 곧 $r_k = 0$이 되어 $(0, [1]) = 0$이어야 한다.
:::

:::check[$R$-준동형 $f, g : R^n \to N$이 모든 $e_k$에서 같은 값을 가지면 $f = g$인가?]
그렇다. $n \ge 1$이면 표준기저가 $R^n$을 생성하므로 (3)에 의해 $f = g$이다. $n = 0$이면 $R^0$의 원소는 영원 하나뿐이고 두 준동형 모두 그것을 $0$으로 보내므로 $f = g$이다.
:::

---
title: 왼쪽 가군의 자기준동형환
title_en: The Endomorphism Ring of a Left Module
aliases: [자기준동형환, 왼쪽 가군의 자기준동형, 자유 왼쪽 가군의 자기준동형환, 멱등원이 주는 자기준동형환, endomorphism ring, endomorphism algebra, endomorphisms of the regular module]
kind: theorem
field: ring-theory
msc: ["16S50", "16D10"]
level: undergrad
summary: 왼쪽 가군의 자기준동형 전체가 합성을 곱으로 하는 환을 이룬다. 환 자신의 자기준동형환은 반대환과 동형이고, 멱등원 e 가 생성하는 왼쪽 아이디얼의 자기준동형환은 eRe 의 반대환과 동형이다. 같은 가군 여러 개의 직합의 자기준동형환은 행렬환이고, 서로 준동형이 없는 가군들의 직합의 자기준동형환은 직곱이다.
requires: [ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, center-and-opposite-ring, matrix-ring-over-a-ring, independence-and-basis-of-modules, basis-extension-over-a-field, quaternion]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 1.22, p.10; Proposition 2.16 의 증명, p.27"
    checked: original
    note: "출처의 연습문제는 정칙 표현의 자기준동형 대수가 곱의 순서를 바꾼 대수와 같다는 것을 묻는다. (2)가 이것을 단위원을 갖는 환에서 증명한 것이다. Proposition 2.16 의 증명은 서로 동형이 아닌 기약 표현의 직합의 자기준동형 대수를 행렬대수의 직합으로 적는다. (4)와 (5)를 이어 쓴 것에 해당한다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Basic definitions 의 L_a, R_a 에 관한 항목과 그다음 항목, p.4"
    checked: original
    note: "출처는 왼쪽 곱하기와 모두 교환되는 φ 가 b = φ(1) 을 오른쪽에 곱하는 사상이라고 적는다. (2)의 증명도 1 의 값을 본다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/WedderburnArtin.lean:151"
    checked: original
    note: "유한생성 반단순가군의 자기준동형환이 단순가군의 자기준동형환 위의 행렬환의 직곱이라는 정리이다. 직합의 자기준동형환을 행렬환과 직곱으로 바꾸는 단계가 이 항목의 (4), (5)에 해당한다."
  - ref: bresar-wedderburn-artin
    loc: "Example 2.11, p.4"
    checked: original
    note: "출처는 나눗셈환 D 위의 행렬환 R 에서 E_ii R E_ii 가 D 와 동형이라고 적는다. 예시 '$M_{2 \\times 2}(k)$-가군 $k^2$의 자기준동형환'에서 쓰는 환이 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|환]]이고 $M$이 영가군이 아닌 왼쪽 $R$-가군이라 하자. [[left-module|왼쪽 가군]], [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], $\operatorname{ModHom}_R$, 동형사상, [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]], 포함 $\iota_i$, 사영 $\operatorname{pr}_i$, $M^n$을 쓴다. 반대환, 멱등원 $e$가 주는 환 $eRe$, $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이고, $M_{n \times n}$은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것이다.

**자기준동형환.** $\operatorname{End}_R(M) = \operatorname{ModHom}_R(M, M)$에 값마다의 덧셈과, 합성을 곱으로 하는 곱셈
$$
\varphi\psi = \varphi \circ \psi
$$
를 준 것을 $M$의 **자기준동형환**(endomorphism ring)이라 한다. 곱 $\varphi\psi$에서는 오른쪽의 $\psi$를 먼저 적용한다. 영가군에서는 이 집합의 원소가 하나뿐이어서 단위원을 갖는 환이 되지 않으므로 정의하지 않는다.

다음이 성립한다.

1. (환)
   - (i) $\operatorname{End}_R(M)$은 단위원 $i_M$을 갖는 환이다. 그 가역원은 정확히 $M$에서 $M$으로의 동형사상이고, 역원은 역함수이다.
   - (ii) $M$은 $\varphi x = \varphi(x)$로 왼쪽 $\operatorname{End}_R(M)$-가군이고, 모든 $\varphi \in \operatorname{End}_R(M)$, $r \in R$, $x \in M$에서 $\varphi(rx) = r(\varphi x)$이다. [[left-module|왼쪽 가군]]의 (2)의 환 준동형 $\lambda : R \to \operatorname{End}(M, +)$에 대하여 $\operatorname{End}_R(M)$은 환 $\operatorname{End}(M, +)$에서 $\lambda(R)$의 중심화이다.
   - (iii) $\theta : M \to M'$이 왼쪽 $R$-가군의 동형사상이면, $\varphi$를 $\theta \circ \varphi \circ \theta^{-1}$로 보내는 함수는 환 동형사상 $\operatorname{End}_R(M) \to \operatorname{End}_R(M')$이다.
2. ($R$ 자신) $a \in R$에 대하여 $x$를 $xa$로 보내는 함수를 $\rho_a : R \to R$로 쓰자. $a$를 $\rho_a$로 보내는 함수는 환 동형사상 $R^{\mathrm{op}} \to \operatorname{End}_R(R)$이고, 그 역함수는 $\varphi$를 $\varphi(1)$로 보낸다. 곧 $\rho_a\rho_b = \rho_{ba}$이다.
3. (멱등원) $e \in R$이 멱등원이고 $Q$가 왼쪽 $R$-가군이라 하자.
   - (i) $eQ = \{ex : x \in Q\}$는 $ex = x$인 $x \in Q$ 전체의 집합이고 $(Q, +)$의 부분군이다. $\varphi$를 $\varphi(e)$로 보내는 함수는 덧셈군의 동형사상 $\operatorname{ModHom}_R(Re, Q) \to eQ$이고, 그 역함수는 $y \in eQ$를 $x$에서의 값이 $xy$인 $R$-준동형 $Re \to Q$로 보낸다.
   - (ii) $e \ne 0$이면, $a \in eRe$를 $x$에서의 값이 $xa$인 함수 $Re \to Re$로 보내는 함수는 환 동형사상 $(eRe)^{\mathrm{op}} \to \operatorname{End}_R(Re)$이다.
4. (직합 사이의 준동형과 행렬)
   - (i) $m, n \ge 0$이고 $M_1, \dots, M_n$과 $N_1, \dots, N_m$이 왼쪽 $R$-가군의 열이라 하자. $R$-준동형 $\varphi : \bigoplus_{j=1}^{n} M_j \to \bigoplus_{i=1}^{m} N_i$에 $\varphi_{i,j} = \operatorname{pr}_i \circ \varphi \circ \iota_j \in \operatorname{ModHom}_R(M_j, N_i)$의 모임을 대응시키면, 이것은 덧셈을 보존하는 전단사이고 $\varphi(x)_i = \sum_{j=1}^{n} \varphi_{i,j}(x_j)$이다. $\psi : \bigoplus_{i=1}^{m} N_i \to \bigoplus_{l=1}^{h} P_l$도 이런 $R$-준동형이면 $(\psi \circ \varphi)_{l,j} = \sum_{i=1}^{m} \psi_{l,i} \circ \varphi_{i,j}$이다.
   - (ii) $n \ge 1$이면 $\varphi$를 $(i, j)$ 성분이 $\operatorname{pr}_i \circ \varphi \circ \iota_j$인 행렬로 보내는 함수는 환 동형사상 $\operatorname{End}_R(M^n) \to M_{n \times n}(\operatorname{End}_R(M))$이다.
   - (iii) $n \ge 1$이면 $\operatorname{End}_R(R^n) \cong M_{n \times n}(R^{\mathrm{op}}) \cong M_{n \times n}(R)^{\mathrm{op}}$이다.
5. (서로 준동형이 없는 직합) $n \ge 1$이고 $M_1, \dots, M_n$이 영가군이 아닌 왼쪽 $R$-가군의 열이며, $i \ne j$이면 $\operatorname{ModHom}_R(M_j, M_i)$의 원소가 영 준동형뿐이라 하자. 그러면 $\varphi$를 $i$번째 성분이 $\operatorname{pr}_i \circ \varphi \circ \iota_i$인 원소로 보내는 함수
   $$
   \operatorname{End}_R\Bigl(\bigoplus_{i=1}^{n} M_i\Bigr) \to \prod_{i=1}^{n} \operatorname{End}_R(M_i)
   $$
   은 환 동형사상이다.
6. (체 위의 대수) $k$가 체이고 $R$이 $k$-대수라 하자. $\operatorname{End}_R(M)$은 $c$를 $c\,i_M$으로 보내는 함수를 구조 사상으로 하는 $k$-대수이고, (1)의 (iii), (2), (3)의 (ii), (4)의 (ii), (iii), (5)의 환 동형사상은 모두 $k$-대수의 동형사상이다. $M$이 $k$ 위에서 유한차원이면 $\operatorname{End}_R(M)$도 유한차원이고 $\dim_k \operatorname{End}_R(M) \le (\dim_k M)^2$이다. $R = k$이면 $\operatorname{End}_k(M) = L(M, M)$이다.
:::

:::english
Let $R$ be a ring with identity and $M$ a left $R$-module that is not a zero module. We use left modules, homomorphisms of left modules, $\operatorname{ModHom}_R$, isomorphisms, finite direct sums of left modules, the inclusions $\iota_i$, the projections $\operatorname{pr}_i$ and $M^n$. The opposite ring, the ring $eRe$ of an idempotent $e$ and the conventions on $k$-algebras are those of the entry on centers and opposite rings, and $M_{n \times n}$ is that of the entry on matrix rings over a ring.

**The endomorphism ring.** The set $\operatorname{End}_R(M) = \operatorname{ModHom}_R(M, M)$, with pointwise addition and the multiplication $\varphi\psi = \varphi \circ \psi$ given by composition, is called the **endomorphism ring** of $M$. In a product $\varphi\psi$, the right factor $\psi$ is applied first. For a zero module this set has only one element and is not a ring with identity, so it is not defined.

The following hold.

1. (The ring)
   - (i) $\operatorname{End}_R(M)$ is a ring with identity $i_M$. Its units are exactly the isomorphisms from $M$ to $M$, and inverses are inverse functions.
   - (ii) $M$ is a left $\operatorname{End}_R(M)$-module by $\varphi x = \varphi(x)$, and $\varphi(rx) = r(\varphi x)$ for all $\varphi \in \operatorname{End}_R(M)$, $r \in R$, $x \in M$. For the ring homomorphism $\lambda : R \to \operatorname{End}(M, +)$ of (2) of the entry on left modules, $\operatorname{End}_R(M)$ is the centralizer of $\lambda(R)$ in the ring $\operatorname{End}(M, +)$.
   - (iii) If $\theta : M \to M'$ is an isomorphism of left $R$-modules, the function sending $\varphi$ to $\theta \circ \varphi \circ \theta^{-1}$ is a ring isomorphism $\operatorname{End}_R(M) \to \operatorname{End}_R(M')$.
2. ($R$ itself) For $a \in R$, write $\rho_a : R \to R$ for the function sending $x$ to $xa$. The function sending $a$ to $\rho_a$ is a ring isomorphism $R^{\mathrm{op}} \to \operatorname{End}_R(R)$, and its inverse sends $\varphi$ to $\varphi(1)$. That is, $\rho_a\rho_b = \rho_{ba}$.
3. (Idempotents) Let $e \in R$ be an idempotent and $Q$ a left $R$-module.
   - (i) $eQ = \{ex : x \in Q\}$ is the set of $x \in Q$ with $ex = x$, and it is a subgroup of $(Q, +)$. The function sending $\varphi$ to $\varphi(e)$ is an isomorphism of additive groups $\operatorname{ModHom}_R(Re, Q) \to eQ$, and its inverse sends $y \in eQ$ to the $R$-homomorphism $Re \to Q$ whose value at $x$ is $xy$.
   - (ii) If $e \ne 0$, the function sending $a \in eRe$ to the function $Re \to Re$ whose value at $x$ is $xa$ is a ring isomorphism $(eRe)^{\mathrm{op}} \to \operatorname{End}_R(Re)$.
4. (Homomorphisms between direct sums, and matrices)
   - (i) Let $m, n \ge 0$ and let $M_1, \dots, M_n$ and $N_1, \dots, N_m$ be left $R$-modules. Assigning to an $R$-homomorphism $\varphi : \bigoplus_{j=1}^{n} M_j \to \bigoplus_{i=1}^{m} N_i$ the family of $\varphi_{i,j} = \operatorname{pr}_i \circ \varphi \circ \iota_j \in \operatorname{ModHom}_R(M_j, N_i)$ is a bijection preserving addition, and $\varphi(x)_i = \sum_{j=1}^{n} \varphi_{i,j}(x_j)$. If $\psi : \bigoplus_{i=1}^{m} N_i \to \bigoplus_{l=1}^{h} P_l$ is another such $R$-homomorphism, then $(\psi \circ \varphi)_{l,j} = \sum_{i=1}^{m} \psi_{l,i} \circ \varphi_{i,j}$.
   - (ii) If $n \ge 1$, the function sending $\varphi$ to the matrix with $(i, j)$ entry $\operatorname{pr}_i \circ \varphi \circ \iota_j$ is a ring isomorphism $\operatorname{End}_R(M^n) \to M_{n \times n}(\operatorname{End}_R(M))$.
   - (iii) If $n \ge 1$, then $\operatorname{End}_R(R^n) \cong M_{n \times n}(R^{\mathrm{op}}) \cong M_{n \times n}(R)^{\mathrm{op}}$.
5. (Direct sums without homomorphisms between them) Let $n \ge 1$ and let $M_1, \dots, M_n$ be left $R$-modules, none of them a zero module, such that the only element of $\operatorname{ModHom}_R(M_j, M_i)$ is the zero homomorphism whenever $i \ne j$. Then the function $\operatorname{End}_R\bigl(\bigoplus_{i=1}^{n} M_i\bigr) \to \prod_{i=1}^{n} \operatorname{End}_R(M_i)$ sending $\varphi$ to the element with $i$th component $\operatorname{pr}_i \circ \varphi \circ \iota_i$ is a ring isomorphism.
6. (Algebras over a field) Let $k$ be a field and $R$ a $k$-algebra. $\operatorname{End}_R(M)$ is a $k$-algebra whose structure map sends $c$ to $c\,i_M$, and the ring isomorphisms of (1)(iii), (2), (3)(ii), (4)(ii), (iii) and (5) are all isomorphisms of $k$-algebras. If $M$ is finite-dimensional over $k$, so is $\operatorname{End}_R(M)$, and $\dim_k \operatorname{End}_R(M) \le (\dim_k M)^2$. If $R = k$, then $\operatorname{End}_k(M) = L(M, M)$.
:::

## 직관

가군에서 자신으로 가는 준동형은 더할 수 있고 이어서 할 수 있으므로 환을 이룹니다. 이 환은 $R$의 작용과 순서를 바꿀 수 있는 함수의 모임입니다((1)의 (ii)). $R$이 가환이 아니면 $R$의 원소로 곱하는 함수 자체는 여기에 들지 않을 수 있습니다.

$R$ 자신의 경우에 반대환이 나오는 까닭은 두 가지 쓰는 순서가 부딪치기 때문입니다. $R$-준동형 $R \to R$은 오른쪽에 $a$를 곱하는 것뿐인데, $b$를 먼저 곱하고 $a$를 나중에 곱하면 $(xb)a = x(ba)$입니다. 합성으로 쓰면 $\rho_a\rho_b$이고 환의 곱으로 쓰면 $ba$여서 순서가 뒤집힙니다. 이 강의는 왼쪽 가군을 쓰고 함수를 왼쪽에 적으므로, 자기준동형환에서 환의 원소로 돌아갈 때마다 $R^{\mathrm{op}}$가 한 번 나타납니다.

직합에서 나가고 들어오는 준동형은 성분끼리의 준동형을 표로 늘어놓은 것입니다. 합성은 행렬의 곱이 됩니다. 조각이 모두 같으면 행렬환이고, 서로 다른 조각 사이에 준동형이 없으면 대각선만 남아 직곱입니다. 환을 행렬환의 직곱으로 쓰는 정리들은 이 두 사실에 기댑니다.

## 증명

:::idea
$\operatorname{End}_R(M)$이 환인 것은 합성이 덧셈에 대해 양쪽으로 분배된다는 것이다. (2)와 (3)은 준동형 $\varphi$가 생성원 $1$이나 $e$의 값으로 정해진다는 것이고, (4)는 $i_{\bigoplus N_i} = \sum_i \iota_i \circ \operatorname{pr}_i$를 $\psi$와 $\varphi$ 사이에 끼워 넣는 것이다.
:::

:::hint
(3)의 (i)에서 $e = ee$이므로 $\varphi(e) = e\varphi(e)$이고, $x \in Re$이면 $x = xe$이다.
:::

:::hint
(4)의 (iii)은 (ii)에 (2)와 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (4)의 (i), (5)를 잇는다.
:::

:::proof
**1의 증명.** (i) [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (1)의 (iii)에 의해 $\operatorname{End}_R(M)$은 아벨군이고 합성은 양쪽에서 분배법칙을 만족한다. 합성은 결합법칙을 만족하고 $i_M$이 항등원이며, $M \ne \{0\}$이므로 $i_M$은 영 준동형이 아니다. $\varphi\psi = i_M = \psi\varphi$인 $\psi$가 있으면 $\varphi$는 전단사이고 $\psi$는 그 역함수이다. 거꾸로 $\varphi$가 동형사상이면 같은 항목의 (1)의 (ii)에 의해 $\varphi^{-1} \in \operatorname{End}_R(M)$이다.

(ii) 가군의 네 조건은 $(\varphi\psi)(x) = \varphi(\psi(x))$, $(\varphi + \psi)(x) = \varphi(x) + \psi(x)$, $\varphi(x + y) = \varphi(x) + \varphi(y)$, $i_M(x) = x$이다. $\varphi \in \operatorname{End}(M, +)$가 모든 $r$에서 $\varphi \circ \lambda(r) = \lambda(r) \circ \varphi$를 만족한다는 것은 모든 $r$, $x$에서 $\varphi(rx) = r\varphi(x)$라는 것이다.

(iii) $\theta \circ (\varphi \circ \psi) \circ \theta^{-1} = (\theta \circ \varphi \circ \theta^{-1}) \circ (\theta \circ \psi \circ \theta^{-1})$이고 덧셈과 항등함수도 보존한다. $\psi$를 $\theta^{-1} \circ \psi \circ \theta$로 보내는 함수가 역함수이다.

**2의 증명.** 왼쪽 가군의 준동형의 (6)의 (i)을 $M = R$에 쓰면, $\rho_a$는 $1$을 $a$로 보내는 하나뿐인 $R$-준동형 $R \to R$이고, $\varphi$를 $\varphi(1)$로 보내는 함수는 덧셈군의 동형사상 $\operatorname{End}_R(R) \to R$이다. $\rho_a$는 그 역함수에 의한 $a$의 값이다. $\rho_a(\rho_b(x)) = (xb)a = x(ba) = \rho_{ba}(x)$이고, $R^{\mathrm{op}}$에서 $a$와 $b$의 곱은 $ba$이므로 $a$를 $\rho_a$로 보내는 함수는 $R^{\mathrm{op}}$의 곱을 보존한다. $\rho_1 = i_R$이다.

**3의 증명.** (i) $e(ex) = ex$이므로 $eQ$의 두 표현이 같고, $ex - ey = e(x - y)$이므로 부분군이다. $\varphi : Re \to Q$가 $R$-준동형이면 $\varphi(e) = \varphi(ee) = e\varphi(e) \in eQ$이고, $x \in Re$이면 $x = xe$이므로 $\varphi(x) = \varphi(xe) = x\varphi(e)$이다. 따라서 $\varphi$는 $\varphi(e)$로 정해진다. 거꾸로 $y \in eQ$이면 $x$를 $xy$로 보내는 함수 $Re \to Q$는 $R$-준동형이고 $e$에서의 값은 $ey = y$이다. $\varphi$를 $\varphi(e)$로 보내는 함수는 덧셈을 보존한다.

(ii) $e \in Re$이므로 $Re \ne \{0\}$이다. $Q = Re$로 두면 $eQ = \{ere : r \in R\} = eRe$이고, (i)에 의해 진술의 함수는 덧셈을 보존하는 전단사이다. $a, b \in eRe$이면 $(xb)a = x(ba)$이므로 (2)에서처럼 $(eRe)^{\mathrm{op}}$의 곱을 보존하고, 단위원 $e$는 $x$를 $xe = x$로 보내는 항등함수로 간다.

**4의 증명.** (i) [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (1)의 (i)에 의해 $x = \sum_j \iota_j(x_j)$이므로 $\varphi(x)_i = \sum_j \operatorname{pr}_i(\varphi(\iota_j(x_j))) = \sum_j \varphi_{i,j}(x_j)$이다. 거꾸로 준동형 $f_{i,j} : M_j \to N_i$의 모임이 주어지면, 같은 번호의 (ii)에 의해 각 $i$에서 $f_i \circ \iota_j = f_{i,j}$인 $f_i : \bigoplus_j M_j \to N_i$가 정확히 하나 있고, 모든 $i$에서 $\operatorname{pr}_i \circ \varphi = f_i$인 $\varphi$가 정확히 하나 있다. 곧 $\varphi_{i,j} = f_{i,j}$인 $\varphi$가 정확히 하나 있다. 덧셈이 보존되는 것은 합성의 분배법칙이다.

$\varphi(\iota_j(x)) = \sum_i \iota_i(\varphi_{i,j}(x))$이므로
$$
\begin{aligned}
&(\psi \circ \varphi)_{l,j}(x) \\
&\quad = \sum_{i=1}^{m} \operatorname{pr}_l(\psi(\iota_i(\varphi_{i,j}(x)))) \\
&\quad = \sum_{i=1}^{m} \psi_{l,i}(\varphi_{i,j}(x))
\end{aligned}
$$
이다.

(ii) $n \ge 1$이고 $M \ne \{0\}$이므로 $M^n \ne \{0\}$이다. (i)에서 모든 $M_j$와 $N_i$, $P_l$을 $M$으로 두면 덧셈을 보존하는 전단사이고, 합성은 $\operatorname{End}_R(M)$ 위의 행렬의 곱으로 간다. $i_{M^n}$의 $(i, j)$ 성분은 $\operatorname{pr}_i \circ \iota_j$이므로 단위행렬이다.

(iii) (ii)와 (2)에 의해 $\operatorname{End}_R(R^n) \cong M_{n \times n}(\operatorname{End}_R(R))$이고, 환 위의 행렬환의 (4)의 (i)에 의해 이것은 $M_{n \times n}(R^{\mathrm{op}})$와 동형이다. 같은 항목의 (5)에 의해 $M_{n \times n}(R^{\mathrm{op}}) \cong M_{n \times n}(R)^{\mathrm{op}}$이다.

**5의 증명.** (4)의 (i)에서 $i \ne j$이면 $\varphi_{i,j} = 0$이므로 $\varphi$를 $(\varphi_{i,i})_i$로 보내는 함수는 덧셈을 보존하는 전단사이다. $(\psi\varphi)_{i,i} = \sum_j \psi_{i,j} \circ \varphi_{j,i} = \psi_{i,i} \circ \varphi_{i,i}$이고 항등함수는 항등함수의 모임으로 간다.

**6의 증명.** $k \subseteq Z(R)$이므로 왼쪽 가군의 준동형의 (8)의 (i)에 의해 $c\,i_M \in \operatorname{End}_R(M)$이고, $\varphi(cx) = c\varphi(x)$이므로 모든 $\varphi$와 교환된다. $c$를 $c\,i_M$으로 보내는 함수는 $1$을 $i_M$으로 보내는 환 준동형이므로 구조 사상이다. 진술의 동형사상들이 $c$의 상을 $c$의 상으로 보내는 것을 확인하면 된다. (1)의 (iii)에서 $\theta \circ (c\,i_M) \circ \theta^{-1} = c\,i_{M'}$이고, (2)에서 $\rho_c = c\,i_R$이며, (3)의 (ii)에서 $ce$는 $x$를 $x(ce) = cx$로 보내는 함수로 간다. (4)의 (ii)와 (5)에서 $c$를 곱하는 함수의 성분은 대각선에서 $c$를 곱하는 함수, 다른 자리에서 $0$이다. (4)의 (iii)은 이것들과 환 위의 행렬환의 (8)을 잇는다.

$M$이 유한차원이고 $d = \dim_k M$이면, $M \ne \{0\}$이므로 $d \ge 1$이다. $M$의 기저 $u_1, \dots, u_d$를 잡으면 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (3)에 의해 $x$를 $\sum_i x_iu_i$로 보내는 함수는 $k$-가군의 동형사상 $k^d \to M$이다. (4)의 (iii)을 $R = k$, $n = d$에 쓰고 (1)의 (iii)을 쓰면 $\operatorname{End}_k(M) \cong M_{d \times d}(k)$이며, 이 동형은 $k$-선형이므로 환 위의 행렬환의 (8)에 의해 $\dim_k \operatorname{End}_k(M) = d^2$이다. $k$-준동형은 $k$-선형사상이므로 $\operatorname{End}_k(M) = L(M, M)$이다. 왼쪽 가군의 준동형의 (8)의 (ii)에 의해 $\operatorname{End}_R(M)$은 $L(M, M)$의 부분공간이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 유한차원이고 차원이 $d^2$ 이하이다.
:::

## 예시와 반례

:::example[$M_{2 \times 2}(k)$-가군 $k^2$의 자기준동형환]
$k$가 체이고 $R = M_{2 \times 2}(k)$이며 $k^2$이 행렬과 열의 곱으로 왼쪽 $R$-가군이라 하겠습니다. $A \in RE_{1,1}$을 그 첫째 열로 보내는 함수는 동형사상 $RE_{1,1} \to k^2$입니다. (3)의 (ii)와 (1)의 (iii)에 의해
$$
\begin{aligned}
\operatorname{End}_R(k^2) &\cong (E_{1,1}RE_{1,1})^{\mathrm{op}} \\
&\cong k
\end{aligned}
$$
입니다. $E_{1,1}RE_{1,1} = \{aE_{1,1} : a \in k\}$이기 때문입니다. $aE_{1,1}$을 오른쪽에 곱하는 것은 첫째 열에 $a$를 곱하는 것이므로, $k^2$의 자기준동형은 스칼라배뿐입니다. 한편 $\operatorname{End}_k(k^2)$은 (4)의 (iii)에 의해 $M_{2 \times 2}(k)$와 동형입니다. $R$의 작용과 교환되어야 한다는 조건이 $4$차원을 $1$차원으로 줄입니다.
:::

:::example[사원수를 왼쪽 가군으로 볼 때]
[[quaternion|사원수]]의 환 $\mathbf{H}$를 왼쪽 $\mathbf{H}$-가군으로 보면 (2)에 의해 자기준동형은 $x$를 $xa$로 보내는 $\rho_a$뿐입니다. $\rho_{\mathbf{i}}\rho_{\mathbf{j}}$는 $x$를 $(x\mathbf{j})\mathbf{i} = x(\mathbf{j}\mathbf{i}) = -x\mathbf{k}$로 보내므로 $\rho_{\mathbf{k}}$가 아니라 $\rho_{-\mathbf{k}}$입니다. $x$를 $\mathbf{i}x$로 보내는 함수는 자기준동형이 아닙니다. $\mathbf{j}$를 곱하는 것과 견주면 $\mathbf{i}(\mathbf{j}x)$와 $\mathbf{j}(\mathbf{i}x)$가 $x = \mathbf{1}$에서 $\mathbf{k}$와 $-\mathbf{k}$로 다릅니다.
:::

:::counterexample[(5)의 가정이 없으면 직곱이 아닐 수 있다]
$R = k$가 체이고 $M_1 = M_2 = k$이면 $\operatorname{ModHom}_k(M_1, M_2) \ne \{0\}$이므로 (5)의 가정이 성립하지 않습니다. 실제로 $\operatorname{End}_k(k \oplus k) \cong M_{2 \times 2}(k)$는 $4$차원이고 가환환이 아니지만, $\operatorname{End}_k(k) \times \operatorname{End}_k(k) \cong k \times k$는 $2$차원인 가환환입니다. 이때 $\varphi$를 $(\varphi_{1,1}, \varphi_{2,2})$로 보내는 함수는 곱을 보존하지 않습니다. $E_{1,2}E_{2,1} = E_{1,1}$은 대각성분이 $1$, $0$이지만 $E_{1,2}$와 $E_{2,1}$의 대각성분은 모두 $0$입니다.
:::

## 확인 질문

:::check[$R$이 가환환이면 $\operatorname{End}_R(R)$과 $\operatorname{End}_R(R^n)$은 무엇인가?]
$R^{\mathrm{op}} = R$이므로 (2)에 의해 $\operatorname{End}_R(R) \cong R$이고, (4)의 (iii)에 의해 $\operatorname{End}_R(R^n) \cong M_{n \times n}(R)$입니다. $R$이 체이면 $k^n$에서 자신으로 가는 선형사상을 행렬로 적는 익숙한 대응입니다.
:::

:::check[$M$을 왼쪽 $\operatorname{End}_R(M)$-가군으로 보면 $R$의 원소로 곱하는 함수는 어떤 함수인가?]
$\operatorname{End}_R(M)$-준동형입니다. $E = \operatorname{End}_R(M)$이라 하고 $x$를 $rx$로 보내는 함수를 $\lambda(r)$이라 하면, (1)의 (ii)에 의해 $\lambda(r)(\varphi x) = r\varphi(x) = \varphi(rx) = \varphi\lambda(r)(x)$이므로 $\lambda(r) \in \operatorname{End}_E(M)$입니다. $\operatorname{End}_E(M)$의 원소가 모두 이런 꼴인지는 가군에 따라 다릅니다.
:::

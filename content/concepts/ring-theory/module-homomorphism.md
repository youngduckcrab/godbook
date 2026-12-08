---
title: 가군 준동형과 동형사상
title_en: Module Homomorphisms and Isomorphisms
aliases: [R-가군 준동형, R-준동형, 가군 동형사상, 영 준동형, module homomorphism, R-module homomorphism, R-map, module isomorphism]
kind: definition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: R-가군 사이의 함수가 덧셈과 스칼라배를 보존할 때 R-가군 준동형이라 하고, 전단사인 준동형을 동형사상이라 한다. 기본 성질, 한 줄 판정법, 합성과 역함수, 부분가군으로의 제한을 보이고, 체 위에서는 선형사상, ℤ-가군과 ℤₙ-가군에서는 군 준동형과 같다는 것과 스칼라의 제한을 따라서도 준동형이라는 것을 보인다.
requires: [function, composition-preserves-injectivity-and-surjectivity, bijective-iff-inverse-is-a-function, polynomial-ring, formal-derivative, function-composition, inverse-function, adding-or-removing-an-element, injective-surjective-bijective, group, group-homomorphism, group-isomorphism, power-in-a-group, number-groups, ring, field, vector-space-over-a-field, linear-maps-over-a-field, linear-map, ideal, quotient-ring, module, modules-vector-spaces-and-abelian-groups, submodule, restriction-of-scalars, integers-modulo-n]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Homomorphisms and Isomorphisms 소절: 'R-Module Homomorphism'(def-module-homomorphism), source/main.ptx:13848–13874; 연습 'φ(0)=0', 13876–13890; 주의 13892–13896; 예 'Multipication Map is R-Map', 13898–13944; 'R-Module Isomorphism'(def-module-isomorphism), 13946–13955와 그 뒤 문단 13958; 'Module Isomorphisms and Bijections'(cor-module-isomorphisms-and-bijections), 13961–13974. 같은 절의 \\Hom 소절: 'Hom_R(M,N) is an R-module'(prop-hom-module), 14045–14067; 같은 절 끝의 요약(outcomes), 14383–14417. Bases, Free Modules, Vector Spaces 장, Matrices and Change of Basis 절의 Matrices of Linear Transformations 소절: 예 'Matrix Representing the Derivative Operator'(ex-r-vector-space-of-polynomials-p_n), 15981–15995. Qualifying Exams 부록, January 2019 절의 Section II: Rings, Modules, and Linear Algebra 소절: 'Problem 5', 27826–27862"
    checked: original
    note: "출처는 R-가군 M, N 사이의 함수 φ 가 덧셈을 보존하고(φ(m + n) = φ(m) + φ(n), 곧 덧셈군의 준동형) 스칼라배를 보존할 때(φ(rm) = rφ(m)) R-가군 준동형(R-map)이라 한다(13851–13862). 이 항목의 정의와 같다. 13866 은 R 가 체이면 이것을 선형변환이라 부른다고 적고, 이것이 (6)의 첫 문장에 해당한다. φ(0) = 0 은 연습으로 두고 군 준동형의 성질로 푼다(13879–13887). 이것이 (1)의 첫 부분이다. 13894 는 가군 준동형이 1 을 1 로 보낼 필요가 없다고 적는다. 예 'Multipication Map is R-Map' 의 둘째 문장(13911–13912)은 부분가군의 포함 함수가 준동형이라고 적고, 이것이 (5)의 (i)의 포함 함수이다. prop-hom-module 은 Hom_R(M, N) 의 영원이 영사상(zero map)이라고 적는다(14064). 출처는 동형사상을 '준동형 ϕ : N → M 이 있어 φ ∘ ϕ = id_M, ϕ ∘ φ = id_N 인 준동형 φ : M → N' 으로 정의한다(13949). 적힌 그대로는 φ ∘ ϕ 가 N 위의 함수, ϕ ∘ φ 가 M 위의 함수이므로 두 항등함수의 첨자가 서로 바뀌어 있다. 이 항목은 동형사상을 전단사인 준동형으로 정의하고, 출처의 정의(첨자를 바로잡은 꼴)와 같다는 것을 (4)의 (ii)로 보인다. 출처는 그 동치를 따름정리로 진술하고(13964) 군의 같은 정리를 들어 증명한다(13970–13971). 이 항목의 (4)는 역함수가 준동형이라는 것을 직접 확인한다. 절 끝의 요약은 가군 준동형을 스칼라배를 보존하는 아벨군의 준동형이라 하고 체 위에서는 선형변환이라 부른다고 다시 적으며(14387–14388), 곱하는 사상, 포함 사상, 몫 사상이 모두 준동형이라고 적는다(14407). 반례 '$\\mathbb{Z}[X]$ 위의 형식적 도함수'의 사상 D 는 출처의 예 'Matrix Representing the Derivative Operator' 가 체 F 위의 3차 이하 다항식 공간에서 선형변환으로 다루는 도함수와 같은 종류의 사상이다(15983). 그 반례는 같은 사상이 계수의 환 위에서는 준동형이지만 다항식환 위에서는 준동형이 아니라는 것을 본다. (7)의 (i)은 출처의 자격시험 문제 January 2019 Section II 'Problem 5' 의 풀이 첫 부분이 ℤ-가군 사이에서 군 준동형이면 f(ng) = nf(g) 이므로 가군 준동형이라고 보이는 것(27839–27844)과 같다."
proof: full
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$, $M'$, $M''$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. $0_M$, $-x$, 스칼라배, 정수배 $q \cdot x$, 합 $\sum$은 그 항목의 것이다. 부분가군은 [[submodule|부분가군]]의 뜻이다.

**준동형.** [[function|함수]] $\varphi : M \to M'$이 $M$에서 $M'$으로의 **$R$-가군 준동형**(module homomorphism), 줄여서 **$R$-준동형**인 것은 정확히 모든 $x, y \in M$과 모든 $r \in R$에서
$$
\begin{aligned}
\varphi(x + y) &= \varphi(x) + \varphi(y), \\
\varphi(rx) &= r\varphi(x)
\end{aligned}
$$
일 때이다. 각 등식의 왼쪽 연산은 $M$의 것, 오른쪽 연산은 $M'$의 것이다. 스칼라의 환이 문맥에서 분명하면 그냥 **준동형**이라 한다.

**동형사상.** $R$-준동형 $\varphi : M \to M'$이 **동형사상**(isomorphism)인 것은 정확히 $\varphi : M \to M'$이 [[injective-surjective-bijective|전단사]]일 때이다. $M$에서 $M'$으로의 동형사상이 있을 때 $M$과 $M'$은 **$R$-가군으로 동형**(isomorphic)이라 하고 $M \cong M'$으로 쓴다. 군과 환의 동형과 같은 기호이므로, 헷갈릴 때는 "$R$-가군으로"를 붙여 말한다.

다음이 성립한다. 아래에서 $\varphi : M \to M'$은 $R$-준동형이다.

1. (기본 성질) $\varphi$는 덧셈군 $(M, +)$에서 덧셈군 $(M', +)$로의 [[group-homomorphism|군 준동형]]이다. 따라서 $\varphi(0_M) = 0_{M'}$이고, $x, y \in M$이면 $\varphi(-x) = -\varphi(x)$, $\varphi(x - y) = \varphi(x) - \varphi(y)$이며, 모든 정수 $q$에서 $\varphi(q \cdot x) = q \cdot \varphi(x)$이다. $m$, $n$이 $m - 1 \le n$인 정수이고 $m \le k \le n$인 번호 $k$마다 $r_k \in R$와 $x_k \in M$이 정해져 있으면
   $$\varphi\Bigl(\sum_{k=m}^{n} r_k x_k\Bigr) = \sum_{k=m}^{n} r_k\,\varphi(x_k)$$
   이다.
2. (판정법) 함수 $\psi : M \to M'$이 $R$-준동형인 것은 정확히 모든 $x, y \in M$과 모든 $r \in R$에서 $\psi(rx + y) = r\psi(x) + \psi(y)$일 때이다.
3. (항등함수, 합성, 영 준동형) [[inverse-function|항등함수]] $i_M : M \to M$은 동형사상이다. $\psi : M' \to M''$이 $R$-준동형이면 [[function-composition|합성]] $\psi \circ \varphi : M \to M''$도 $R$-준동형이고, $\varphi$와 $\psi$가 둘 다 동형사상이면 $\psi \circ \varphi$도 동형사상이다. 모든 $x \in M$에서 값이 $0_{M'}$인 함수 $M \to M'$은 $R$-준동형이고, 이것을 **영 준동형**(zero homomorphism)이라 한다.
4. (동형사상)
   - (i) $\varphi$가 동형사상이면 [[inverse-function|역함수]] $\varphi^{-1} : M' \to M$은 $R$-준동형이고 동형사상이다.
   - (ii) $\varphi$가 동형사상인 것은 정확히 $R$-준동형 $\psi : M' \to M$으로서 $\psi \circ \varphi = i_M$이고 $\varphi \circ \psi = i_{M'}$인 것이 있을 때이다. 그때 $\psi = \varphi^{-1}$이다.
   - (iii) $M \cong M$이다. $M \cong M'$이면 $M' \cong M$이다. $M \cong M'$이고 $M' \cong M''$이면 $M \cong M''$이다.
5. (부분가군) 부분가군은 [[submodule|부분가군]]의 (2)에 의해 제한한 연산으로 $R$-가군으로 본다.
   - (i) $N$이 $M$의 부분가군이면 $\varphi$의 $N$으로의 [[adding-or-removing-an-element|제한]] $\varphi|_N : N \to M'$은 $R$-준동형이다. 특히 $\varphi = i_M$으로 두면, 모든 $x \in N$에서 값이 $x$인 함수 $N \to M$, 곧 **포함 함수**는 단사인 $R$-준동형이다.
   - (ii) $N'$이 $M'$의 부분가군이고 모든 $x \in M$에서 $\varphi(x) \in N'$이면, 같은 집합 $\varphi$를 함수 $\varphi : M \to N'$으로 선언한 것은 $R$-준동형이다.
6. (체) $R$가 [[field|체]] $F$이면 $M$, $M'$은 ([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해) $F$ 위의 [[vector-space-over-a-field|벡터공간]]이다. 함수 $M \to M'$이 $F$-준동형인 것은 정확히 [[linear-maps-over-a-field|체 위의 선형사상]]의 뜻에서 $F$-선형사상일 때이고, 동형사상인 것은 정확히 그 항목의 뜻에서 동형사상일 때이다. 따라서 $M \cong M'$의 두 뜻은 같다. $F = \mathbb{R}$이면 $\mathbb{R}$-준동형은 정확히 [[linear-map|선형사상]]의 뜻에서 선형사상이다.
7. ($\mathbb{Z}$-가군과 $\mathbb{Z}_n$-가군) $\mathbb{Z}$-가군의 스칼라배는 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 것이다.
   - (i) $\mathbb{Z}$-가군 $M$, $M'$ 사이의 함수가 $\mathbb{Z}$-준동형인 것은 정확히 덧셈군 $(M, +)$에서 $(M', +)$로의 군 준동형일 때이다. 따라서 그 함수가 $\mathbb{Z}$-가군의 동형사상인 것은 정확히 [[group-isomorphism|군 동형사상]]일 때이고, $\mathbb{Z}$-가군으로 동형인 것은 정확히 덧셈군으로 동형일 때이다.
   - (ii) $n \ge 2$인 정수 $n$과 $\mathbb{Z}_n$-가군 $M$, $M'$에 대해서도 같다. 곧 $M$, $M'$ 사이의 함수가 $\mathbb{Z}_n$-준동형인 것은 정확히 덧셈군의 군 준동형일 때이다.
8. (스칼라의 제한)
   - (i) $S$가 단위원을 갖는 가환환이고 $\theta : S \to R$가 $\theta(1) = 1$인 환 준동형이라 하자. $R$-준동형 $\varphi : M \to M'$은 [[restriction-of-scalars|스칼라의 제한]]의 (1)로 $\theta$를 따라 본 $S$-가군 $M$에서 $S$-가군 $M'$으로의 $S$-준동형이다.
   - (ii) $I$가 $R$의 진[[ideal|아이디얼]]이고, 모든 $a \in I$에서 $aM = \{0_M\}$이고 $aM' = \{0_{M'}\}$이라 하자. 곧 모든 $a \in I$, $x \in M$, $x' \in M'$에서 $ax = 0_M$, $ax' = 0_{M'}$이다. $M$, $M'$을 스칼라의 제한의 (4)의 (ii)로 [[quotient-ring|몫환]] $R/I$ 위의 가군으로 보면, 함수 $M \to M'$이 $R/I$-준동형인 것은 정확히 $R$-준동형일 때이다.
:::

:::english
Let $R$ be a commutative ring with unity and $M$, $M'$, $M''$ $R$-modules in the sense of the entry on modules. $0_M$, $-x$, scalar multiplication, integer multiples $q \cdot x$ and sums $\sum$ are those of that entry, and submodules are in the sense of the entry on submodules.

**Homomorphism.** A function $\varphi : M \to M'$ is an **$R$-module homomorphism** from $M$ to $M'$, or **$R$-homomorphism** for short, exactly when for all $x, y \in M$ and all $r \in R$
$$
\begin{aligned}
\varphi(x + y) &= \varphi(x) + \varphi(y), \\
\varphi(rx) &= r\varphi(x).
\end{aligned}
$$
In each equation the operations on the left are those of $M$ and those on the right are those of $M'$. When the ring of scalars is clear from context we just say **homomorphism**.

**Isomorphism.** An $R$-homomorphism $\varphi : M \to M'$ is an **isomorphism** exactly when $\varphi : M \to M'$ is bijective. When there is an isomorphism from $M$ to $M'$, we say $M$ and $M'$ are **isomorphic as $R$-modules** and write $M \cong M'$. This is the same symbol as for groups and rings, so we add "as $R$-modules" when there is a risk of confusion.

The following hold. Below, $\varphi : M \to M'$ is an $R$-homomorphism.

1. (Basic properties) $\varphi$ is a group homomorphism from the additive group $(M, +)$ to the additive group $(M', +)$. Hence $\varphi(0_M) = 0_{M'}$, and for $x, y \in M$ we have $\varphi(-x) = -\varphi(x)$, $\varphi(x - y) = \varphi(x) - \varphi(y)$ and $\varphi(q \cdot x) = q \cdot \varphi(x)$ for every integer $q$. If $m$, $n$ are integers with $m - 1 \le n$ and for each index $k$ with $m \le k \le n$ we are given $r_k \in R$ and $x_k \in M$, then
   $$\varphi\Bigl(\sum_{k=m}^{n} r_k x_k\Bigr) = \sum_{k=m}^{n} r_k\,\varphi(x_k).$$
2. (Criterion) A function $\psi : M \to M'$ is an $R$-homomorphism exactly when $\psi(rx + y) = r\psi(x) + \psi(y)$ for all $x, y \in M$ and all $r \in R$.
3. (Identity, composition, zero homomorphism) The identity function $i_M : M \to M$ is an isomorphism. If $\psi : M' \to M''$ is an $R$-homomorphism, then the composite $\psi \circ \varphi : M \to M''$ is an $R$-homomorphism, and if $\varphi$ and $\psi$ are both isomorphisms then so is $\psi \circ \varphi$. The function $M \to M'$ whose value at every $x \in M$ is $0_{M'}$ is an $R$-homomorphism, called the **zero homomorphism**.
4. (Isomorphisms)
   - (i) If $\varphi$ is an isomorphism, then the inverse function $\varphi^{-1} : M' \to M$ is an $R$-homomorphism and an isomorphism.
   - (ii) $\varphi$ is an isomorphism exactly when there is an $R$-homomorphism $\psi : M' \to M$ with $\psi \circ \varphi = i_M$ and $\varphi \circ \psi = i_{M'}$. In that case $\psi = \varphi^{-1}$.
   - (iii) $M \cong M$. If $M \cong M'$ then $M' \cong M$. If $M \cong M'$ and $M' \cong M''$ then $M \cong M''$.
5. (Submodules) Submodules are regarded as $R$-modules with the restricted operations, by (2) of the entry on submodules.
   - (i) If $N$ is a submodule of $M$, the restriction $\varphi|_N : N \to M'$ is an $R$-homomorphism. In particular, taking $\varphi = i_M$, the function $N \to M$ whose value at every $x \in N$ is $x$, that is, the **inclusion**, is an injective $R$-homomorphism.
   - (ii) If $N'$ is a submodule of $M'$ and $\varphi(x) \in N'$ for all $x \in M$, then the same set $\varphi$ declared as a function $\varphi : M \to N'$ is an $R$-homomorphism.
6. (Fields) If $R$ is a field $F$, then $M$, $M'$ are vector spaces over $F$ (by (1) of the entry on modules, vector spaces and abelian groups). A function $M \to M'$ is an $F$-homomorphism exactly when it is an $F$-linear map in the sense of the entry on linear maps over a field, and it is an isomorphism exactly when it is an isomorphism in the sense of that entry. Hence the two meanings of $M \cong M'$ agree. If $F = \mathbb{R}$, the $\mathbb{R}$-homomorphisms are exactly the linear maps in the sense of the entry on linear maps.
7. ($\mathbb{Z}$-modules and $\mathbb{Z}_n$-modules) The scalar multiplication of a $\mathbb{Z}$-module is that of (2) of the entry on modules, vector spaces and abelian groups.
   - (i) A function between $\mathbb{Z}$-modules $M$, $M'$ is a $\mathbb{Z}$-homomorphism exactly when it is a group homomorphism from $(M, +)$ to $(M', +)$. Hence it is an isomorphism of $\mathbb{Z}$-modules exactly when it is a group isomorphism, and $M$, $M'$ are isomorphic as $\mathbb{Z}$-modules exactly when they are isomorphic as additive groups.
   - (ii) The same holds for an integer $n \ge 2$ and $\mathbb{Z}_n$-modules $M$, $M'$: a function between them is a $\mathbb{Z}_n$-homomorphism exactly when it is a group homomorphism of the additive groups.
8. (Restriction of scalars)
   - (i) Let $S$ be a commutative ring with unity and $\theta : S \to R$ a ring homomorphism with $\theta(1) = 1$. An $R$-homomorphism $\varphi : M \to M'$ is an $S$-homomorphism from the $S$-module $M$ to the $S$-module $M'$ viewed along $\theta$ by (1) of the entry on restriction of scalars.
   - (ii) Let $I$ be a proper ideal of $R$ with $aM = \{0_M\}$ and $aM' = \{0_{M'}\}$ for all $a \in I$, that is, $ax = 0_M$ and $ax' = 0_{M'}$ for all $a \in I$, $x \in M$, $x' \in M'$. Regarding $M$, $M'$ as modules over the quotient ring $R/I$ by (4)(ii) of the entry on restriction of scalars, a function $M \to M'$ is an $R/I$-homomorphism exactly when it is an $R$-homomorphism.
:::

## 직관

가군 준동형은 "더하기와 스칼라배를 그대로 옮기는 함수"입니다. 더한 뒤 옮기나 옮긴 뒤 더하나 같고, $r$배한 뒤 옮기나 옮긴 뒤 $r$배하나 같습니다. 환율표로 돈을 바꾸는 일과 닮았습니다. 두 지갑을 합친 뒤 바꾼 금액은 따로 바꾼 뒤 합친 금액과 같고, 돈을 세 배로 늘린 뒤 바꾼 금액은 바꾼 금액을 세 배로 늘린 것과 같습니다.

스칼라가 무엇인지에 따라 두 번째 조건이 하는 일이 다릅니다. (7)에서처럼 $\mathbb{Z}$의 스칼라배는 정수배, 곧 덧셈을 되풀이하거나 그 역원을 취한 것이므로, 덧셈을 보존하면 스칼라배는 저절로 보존됩니다. 체 위에서는 두 조건이 선형사상의 두 조건 그대로입니다(6). 다항식환 $\mathbb{Z}[X]$ 위에서는 덧셈을 보존하지만 스칼라배를 보존하지 않는 함수가 있습니다(아래 반례). 환 준동형과 달리 가군 준동형에는 "1 을 1 로" 같은 조건이 없습니다. 가군에는 일반적으로 원소끼리의 곱셈도 단위원도 없기 때문입니다. 그래서 영 준동형도 늘 준동형입니다(3).

## 증명

:::idea
덧셈을 보존하므로 군 준동형이고, 군 준동형의 성질이 영원·역원·정수배를 맡는다. 합의 식은 항의 개수에 대한 귀납이다. 동형사상의 역함수는 "$\varphi$를 씌운 값이 같으면 원래 값이 같다"는 단사성으로 준동형임을 확인한다. 일치 진술은 두 정의의 조건을 하나씩 맞대어 본다.
:::

:::hint
(2)의 역방향에서는 $r = 1$로 두어 덧셈 보존을 먼저 얻고, $x = y = 0_M$을 넣어 $\psi(0_M) = 0_{M'}$을 얻은 뒤 $y = 0_M$으로 둔다.
:::

:::hint
(7)의 (i)에서 스칼라배 $qx$는 정수배 $q \cdot x$와 같은 원소이다. 군 준동형은 정수배를 보존한다.
:::

:::proof
**1의 증명.** 정의의 첫 등식은 $\varphi$가 덧셈군 $(M, +)$에서 $(M', +)$로의 군 준동형이라는 것이다([[group-homomorphism|군 준동형]]의 정의를 그 (6)의 덧셈 표기로 읽은 것). 같은 (6)에 의해 $\varphi(0_M) = 0_{M'}$, $\varphi(-x) = -\varphi(x)$이고 모든 정수 $q$에서 $\varphi(q \cdot x) = q \cdot \varphi(x)$이다. 그러면 $\varphi(x - y) = \varphi(x + (-y)) = \varphi(x) + (-\varphi(y)) = \varphi(x) - \varphi(y)$이다.

합의 식은 $n$에 대한 귀납으로 보인다. $n = m - 1$이면 두 쪽이 빈 합이므로 왼쪽은 $\varphi(0_M) = 0_{M'}$이고 오른쪽은 $0_{M'}$이다. $n \ge m$이고 $n - 1$에서 성립한다고 하자. 합의 정의에 의해 $\sum_{k=m}^{n} r_k x_k = \sum_{k=m}^{n-1} r_k x_k + r_n x_n$이므로, 덧셈 보존, 귀납 가정, 스칼라배 보존에 의해
$$
\begin{aligned}
&\varphi\Bigl(\sum_{k=m}^{n} r_k x_k\Bigr) \\
&\quad = \varphi\Bigl(\sum_{k=m}^{n-1} r_k x_k\Bigr) + \varphi(r_n x_n) \\
&\quad = \sum_{k=m}^{n-1} r_k\,\varphi(x_k) + r_n\,\varphi(x_n)
\end{aligned}
$$
이고, 이것은 다시 합의 정의에 의해 $\sum_{k=m}^{n} r_k\,\varphi(x_k)$이다.

**2의 증명.** $\psi$가 $R$-준동형이면 $\psi(rx + y) = \psi(rx) + \psi(y) = r\psi(x) + \psi(y)$이다. 거꾸로 모든 $r$, $x$, $y$에서 $\psi(rx + y) = r\psi(x) + \psi(y)$라 하자. $r = 1$로 두면 [[module|가군]]의 정의의 조건 (iv) $1x = x$에 의해 $\psi(x + y) = \psi(x) + \psi(y)$이다. 여기에 $x = y = 0_M$을 넣으면 $\psi(0_M) = \psi(0_M) + \psi(0_M)$이고, 군 $(M', +)$에서 양쪽에 $-\psi(0_M)$을 더하면 $\psi(0_M) = 0_{M'}$이다. 이제 $y = 0_M$으로 두면 $\psi(rx) = \psi(rx + 0_M) = r\psi(x) + \psi(0_M) = r\psi(x)$이다.

**3의 증명.** $i_M(x + y) = x + y = i_M(x) + i_M(y)$, $i_M(rx) = rx = r\,i_M(x)$이고, $i_M$은 전단사이다. $\psi \circ \varphi$에 대하여 $(\psi \circ \varphi)(x + y) = \psi(\varphi(x) + \varphi(y)) = \psi(\varphi(x)) + \psi(\varphi(y))$이고 $(\psi \circ \varphi)(rx) = \psi(r\varphi(x)) = r\psi(\varphi(x))$이다. 전단사인 두 함수의 합성은 전단사이므로([[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]), $\varphi$, $\psi$가 동형사상이면 $\psi \circ \varphi$도 동형사상이다. 영 준동형을 $o$라 하면 $o(x + y) = 0_{M'} = 0_{M'} + 0_{M'} = o(x) + o(y)$이고, [[module|가군]]의 (1)의 (i)에 의해 $o(rx) = 0_{M'} = r0_{M'} = r\,o(x)$이다.

**4의 증명.** (i) $\varphi$가 전단사이므로 역함수 $\varphi^{-1} : M' \to M$이 있고 $\varphi \circ \varphi^{-1} = i_{M'}$, $\varphi^{-1} \circ \varphi = i_M$이다([[inverse-function|역관계와 역함수]]). $x', y' \in M'$, $r \in R$라 하고 $x = \varphi^{-1}(x')$, $y = \varphi^{-1}(y')$로 두면 $\varphi(x + y) = \varphi(x) + \varphi(y) = x' + y'$이고 $\varphi(rx) = r\varphi(x) = rx'$이다. 양쪽에 $\varphi^{-1}$을 씌우면 $\varphi^{-1}(x' + y') = x + y = \varphi^{-1}(x') + \varphi^{-1}(y')$이고 $\varphi^{-1}(rx') = rx = r\varphi^{-1}(x')$이다. 따라서 $\varphi^{-1}$은 $R$-준동형이다. $\varphi^{-1}$은 역함수 $\varphi$를 가지므로 전단사이고([[bijective-iff-inverse-is-a-function|전단사일 조건]]), 동형사상이다.

(ii) $\varphi$가 동형사상이면 (i)의 $\psi = \varphi^{-1}$이 조건을 만족한다. 거꾸로 그런 $\psi$가 있다고 하자. $\varphi(x) = \varphi(y)$이면 $x = \psi(\varphi(x)) = \psi(\varphi(y)) = y$이므로 $\varphi$는 단사이고, $x' \in M'$이면 $x' = \varphi(\psi(x'))$이므로 $\varphi$는 전사이다. 따라서 $\varphi$는 동형사상이다. 그때 모든 $x' \in M'$에서 $\varphi(\psi(x')) = x' = \varphi(\varphi^{-1}(x'))$이고 $\varphi$가 단사이므로 $\psi(x') = \varphi^{-1}(x')$이다.

(iii) (3)의 $i_M$이 $M \cong M$을, (i)이 대칭을, (3)의 합성이 추이를 준다.

**5의 증명.** (i) $x, y \in N$, $r \in R$이면 $x + y$와 $rx$는 $M$에서 계산한 것과 같고([[submodule|부분가군]]의 (2)), $\varphi|_N$의 값은 $\varphi$의 값이므로 두 등식이 그대로 성립한다. 포함 함수는 $i_M$의 제한이고, $x \ne y$이면 값이 다르므로 단사이다. (ii) $N'$의 덧셈과 스칼라배는 $M'$의 것을 제한한 것이므로, $\varphi(x) + \varphi(y)$와 $r\varphi(x)$는 $N'$에서 계산해도 $M'$에서 계산한 것과 같다. 따라서 두 등식이 그대로 성립한다.

**6의 증명.** [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $M$을 $F$ 위의 벡터공간으로 본 덧셈과 스칼라배는 가군의 것과 같다. 따라서 $F$-준동형의 두 등식은 [[linear-maps-over-a-field|체 위의 선형사상]]의 정의의 두 등식과 글자 그대로 같다. 두 항목 모두 동형사상을 "전단사인 준동형(선형사상)"으로 정의하므로 동형사상과 $\cong$의 뜻도 같다. $F = \mathbb{R}$이면 그 항목의 (9)에 의해 $\mathbb{R}$-선형사상은 정확히 [[linear-map|선형사상]]이다.

**7의 증명.** (i) $\mathbb{Z}$-준동형은 (1)에 의해 군 준동형이다. 거꾸로 $\psi$가 덧셈군의 군 준동형이면, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (ii)에 의해 스칼라배 $qx$는 정수배 $q \cdot x$와 같은 원소이므로, [[group-homomorphism|군 준동형]]의 (6)에 의해 $\psi(qx) = \psi(q \cdot x) = q \cdot \psi(x) = q\psi(x)$이다. 따라서 $\psi$는 $\mathbb{Z}$-준동형이다. 동형사상은 두 쪽에서 모두 "전단사인 준동형"이므로([[group-isomorphism|군 동형사상]]의 정의) 나머지 두 문장이 따른다.

(ii) $\mathbb{Z}_n$-준동형은 (1)에 의해 군 준동형이다. 거꾸로 $\psi$가 군 준동형이면 같은 항목의 (3)의 (i)에 의해 $[q]x = q \cdot x$이므로 $\psi([q]x) = \psi(q \cdot x) = q \cdot \psi(x) = [q]\psi(x)$이다. $\mathbb{Z}_n$의 원소는 모두 $[q]$ 꼴이다([[integers-modulo-n|법 n의 정수]]).

**8의 증명.** (i) $\theta$를 따라 본 $S$-가군에서 $s$와 $x$의 스칼라배는 $\theta(s)x$이고 덧셈은 그대로이다([[restriction-of-scalars|스칼라의 제한]]의 (1)). 따라서 $\varphi(\theta(s)x) = \theta(s)\varphi(x)$가 $S$-준동형의 둘째 등식이고, 첫째 등식은 그대로이다.

(ii) 스칼라의 제한의 (4)의 (ii)에 의해 $R/I$-가군 $M$, $M'$의 덧셈은 처음의 것이고, 모든 $r \in R$에서 스칼라배는 $(r + I)x = rx$, $(r + I)x' = rx'$이다. $R/I$의 원소는 모두 $r + I$ 꼴이므로, 함수 $\psi : M \to M'$에 대하여 "모든 $r + I \in R/I$와 $x \in M$에서 $\psi((r + I)x) = (r + I)\psi(x)$"는 "모든 $r \in R$와 $x \in M$에서 $\psi(rx) = r\psi(x)$"와 같은 조건이다. 덧셈 조건은 두 쪽에서 같다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $\mathbb{Z}$로 가는 성분의 합]
[[module|가군]]의 (3)의 (ii)의 $\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $(a, b)$를 $a + b$로 보내는 함수 $\sigma : \mathbb{Z}^2 \to \mathbb{Z}$를 보자. $r \in \mathbb{Z}$이면 $\sigma(r(a, b) + (c, d)) = (ra + c) + (rb + d) = r(a + b) + (c + d)$이므로, (2)에 의해 $\sigma$는 $\mathbb{Z}$-준동형이다. $\sigma(1, -1) = 0 = \sigma(0, 0)$이므로 단사가 아니고, $\sigma(n, 0) = n$이므로 전사이다. 따라서 $\sigma$는 동형사상이 아니다.
:::

:::counterexample[$\mathbb{Z}[X]$ 위의 형식적 도함수]
[[polynomial-ring|다항식환]] $\mathbb{Z}[X]$를 [[module|가군]]의 (3)의 (i)로 $\mathbb{Z}[X]$-가군으로 보고, 각 $f$에 [[formal-derivative|형식적 도함수]] $f'$를 대응시키는 함수 $D : \mathbb{Z}[X] \to \mathbb{Z}[X]$를 보자. 형식적 도함수의 (2)에 의해 $D$는 덧셈을 보존한다. 그러나 스칼라 $X$와 원소 $1$의 스칼라배는 곱 $X$이므로 그 상은 $D(X) = X' = 1$이고, 상수 다항식의 형식적 도함수는 $0$이므로(같은 항목의 (1)) 스칼라 $X$와 $D(1) = 0$의 스칼라배는 $0$이다. $1 \ne 0$이므로 $D$는 $\mathbb{Z}[X]$-준동형이 아니다. 한편 $D$는 덧셈군의 군 준동형이므로, $\mathbb{Z}[X]$를 [[restriction-of-scalars|스칼라의 제한]]의 (6)으로 $\mathbb{Z}$-가군으로 보면 (7)의 (i)에 의해 $\mathbb{Z}$-준동형이다. (8)의 (i)은 "큰 환 위의 준동형이면 작은 환 위의 준동형"이라는 한 방향만 말하고, 이 예에서 거꾸로는 성립하지 않는다.
:::

## 확인 질문

:::check[$R$-준동형 $\varphi : M \to M'$과 $x \in M$, $r, s \in R$에 대하여 $\varphi(rx - sx)$를 $\varphi(x)$로 나타내면?]
$(r - s)\varphi(x)$이다. (1)에 의해 $\varphi(rx - sx) = \varphi(rx) - \varphi(sx) = r\varphi(x) - s\varphi(x)$이고, [[module|가군]]의 (1)의 (iii)에 의해 이것은 $(r - s)\varphi(x)$이다.
:::

:::check[원소가 하나인 $R$-가군 $Z$와 $R$-가군 $M$ 사이의 $R$-준동형은 몇 개인가?]
$Z$에서 $M$으로 가는 것도, $M$에서 $Z$로 가는 것도 하나뿐이다. $Z$의 원소는 영원 $0_Z$ 하나이고 (1)에 의해 준동형은 그것을 $0_M$으로 보내야 하므로, $Z \to M$은 영 준동형뿐이다. $M \to Z$는 함수가 하나뿐이고 그것이 영 준동형이다. 둘 다 (3)에 의해 준동형이다.
:::

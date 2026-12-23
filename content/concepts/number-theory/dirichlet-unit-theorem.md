---
title: 디리클레의 가역원 정리
title_en: Dirichlet's Unit Theorem
aliases: [디리클레 단수 정리, 기본 가역원계, 가역원군의 구조, Dirichlet unit theorem, fundamental system of units, fundamental units, unit rank]
kind: theorem
field: number-theory
msc: ["11R27", "11H06"]
level: undergrad
summary: "매장의 유형이 (r, s) 인 수체의 정수환에는 길이가 r + s − 1 인 기본 가역원계가 있다. 곧 모든 가역원은 1의 거듭제곱근 하나와 기본 가역원계의 가역원의 정수 거듭제곱의 곱으로 꼭 한 가지로 써진다. 실이차체에서는 기본 가역원 ε_d 가 길이 1 인 기본 가역원계이다."
requires: [number-field, units-of-a-number-field, signature-of-a-number-field, roots-of-unity-in-a-number-field, logarithmic-embedding, units-with-one-large-conjugate, discrete-subgroup-has-basis, independence-and-basis-of-modules, finite-preimages-lemma, power-in-a-group, matrix, transpose, determinant-of-transpose, determinant-and-invertibility, maximum-of-finite-set, linear-independence, basis, dimension-of-subspace, quadratic-field, fundamental-unit-of-real-quadratic-field]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "8.1절 The Group of Units, Theorem 8.1.2 p.87, 증명 pp.90–93, r + s = 1 인 경우 p.92; 8.2.1절 Pell's Equation pp.93–94; 8.2.2절 Examples with Various Signatures, pp.94–96; 20장 Exercises, 33–35 p.206"
    checked: original
    note: "Theorem 8.1.2 는 가역원군이 1의 거듭제곱근으로 된 유한 순환군과 계수 r + s − 1 인 자유 아벨군의 곱이라고 진술한다. 상이 초평면을 생성한다는 것을 출처는 초평면의 직교 여공간에 들지 않는 벡터가 정하는 일차형식마다 값이 0 이 아닌 가역원을 찾아 보이고, 이 항목은 가역원 ρ개를 찾아 행렬식으로 보인다. 연습문제 33 은 어떤 계수가 나오는지, 34 는 가역원군이 유한할 때 어떤 군이 나오는지 묻는다. 34 는 (5)와 이어진다. 35 의 (a)는 Q(ζ₅) 의 유형이 (0, 2)임을 보이라고 하는데, '차수가 4 인 수체의 ρ'에 나오는 체이다. 93–94쪽은 실이차체에서 이 정리를 펠 방정식의 해에 쓴다. 95쪽은 유형이 (0, 3)인 수체에서 두 가역원의 로그가 서로의 실수배가 아님을 좌표의 부호로 보인다. '로그 매장의 상이 일차독립인 두 가역원'과 같은 생각이고 수체는 다르다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "17장 Structure of the Group of Units in a Number Ring, Theorem 102 와 기본 가역원의 정의, N.B. p.106, 증명 pp.106–115, r = 0 인 경우 pp.105–106; Proposition 97 과 Lemma 98 pp.102–103; Theorem 105 p.118"
    checked: original
    note: "Theorem 102 가 ρ ≥ 1 일 때의 (3)과 같은 내용이다. 출처는 정리가 말하는 가역원의 집합을 fundamental units 라 부른다. 가역원 r + s − 1 개를 찾아 그 로그 벡터가 일차독립임을 행렬식으로 보이는 것은 (2)의 증명과 같은 줄기이다. 출처는 일차형식의 값이 0 이 아닌 가역원이 있다는 Lemma 103 을 써서 행렬식이 0 이 아니도록 가역원을 하나씩 더해 가고, 이 항목은 한꺼번에 얻은 가역원의 행렬이 가역임을 가장 큰 성분을 보아 증명한다. 105–106쪽은 (5)의 ρ = 0 인 수체를 찾는다. 106쪽의 N.B. 는 실이차체의 경우로 (7)과 이어진다. Proposition 97 은 Q(√2) 의 가역원이 1 + √2 의 거듭제곱에 부호를 붙인 것 전체라는 것이고, 'W_K 의 기저를 주지만 기본 가역원계가 아닌 열'에 나오는 체이다. Theorem 105 는 기본 가역원의 로그 벡터가 logarithm space 의 기저라는 것으로 (1)과 이어진다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Units/DirichletTheorem.lean:315–344, unitLattice_span_eq_top; :356–357, rank; :382–386, unitLattice_rank; :457–461, fundSystem; :487–503, exist_unique_eq_mul_prod"
    checked: original
    note: "unitLattice_span_eq_top 은 대각성분의 절댓값이 같은 열의 나머지 성분의 절댓값의 합보다 큰 행렬의 행렬식이 0 이 아니라는 보조정리를 쓴다. (2)의 증명에서 0 이 아닌 해 c 로 하는 논법이 그 보조정리의 증명에 해당한다. exist_unique_eq_mul_prod 가 (3)의 유일한 표현이다."
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, Dirichlet's unit theorem 절, 정리 [Dirichlet's unit theorem] alg-NT/pell.tex:87–96, 기본 가역원의 정의 :101, 예 [Some unit groups] :104–127; Finding fundamental units 절, 표와 정리 [Fundamental units of Pell's equations] :132–179"
    checked: original
    note: "출처는 정리를 'without proof' 로 인용한다. 진술은 (3)의 꼴이고, 가역원들을 고른 것을 fundamental units 라 부른다. 예의 K = Q(√3) 은 'ℚ(√3) 의 기본 가역원 넷'과 같은 수체이고, 출처도 2 + √3 과 그 역원 2 − √3 을 든다. 예의 K = Q(i) 는 (5)에 드는 수체이다. Finding fundamental units 절은 실이차체 몇 개의 기본 가역원의 표를 싣고, 펠 방정식의 가장 작은 해로 기본 가역원을 찾는다. (7)과 이어진다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, 정수환의 가역원군 $\mathcal{O}_K^{\times}$는 [[units-of-a-number-field|수체의 정수환의 가역원]], 매장의 유형 $(r, s)$와 유형에 맞춘 매장의 열은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], $\mu(K)$는 [[roots-of-unity-in-a-number-field|수체 안의 1의 거듭제곱근]], 로그 매장 $\operatorname{Lg}_K$와 $\mathsf{W}_K$는 [[logarithmic-embedding|가역원의 로그 매장]]의 것이다. $\mathbb{Z}$-기저는 덧셈군을 $\mathbb{Z}$-가군으로 보았을 때의 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 기저이다. 정수 지수의 거듭제곱은 [[power-in-a-group|군의 거듭제곱]]의 것이다.

**설정.** $K$는 매장의 유형이 $(r, s)$인 수체이고 $\rho = r + s - 1$이다. 유형에 맞춘 매장의 열 $\sigma_1, \dots, \sigma_{r+s}$를 하나 정해 두고, $\operatorname{Lg}_K$는 이 열이 정하는 로그 매장이다.

**정의.** $m$이 $0$ 이상인 정수라 하자. $\mathcal{O}_K^{\times}$의 원소의 길이 $m$인 열 $\eta_1, \dots, \eta_m$이 $K$의 **기본 가역원계**(fundamental system of units)인 것은 정확히 모든 $u \in \mathcal{O}_K^{\times}$에 대하여
$$
u = \zeta\,\eta_1^{a_1} \cdots \eta_m^{a_m}
$$
인 $\zeta \in \mu(K)$와 정수의 열 $a_1, \dots, a_m$이 정확히 한 짝 있을 때이다. $m = 0$이면 오른쪽은 $\zeta$이다. 길이가 $1$인 기본 가역원계의 하나뿐인 항을 $K$의 **기본 가역원**(fundamental unit)이라 한다. 이 정의에는 매장의 열이 나오지 않는다.

다음이 성립한다.

1. (로그 매장으로 판정) $\mathcal{O}_K^{\times}$의 원소의 열 $\eta_1, \dots, \eta_m$($m \ge 0$)이 기본 가역원계인 것은 정확히 $\operatorname{Lg}_K(\eta_1), \dots, \operatorname{Lg}_K(\eta_m)$이 덧셈군 $\operatorname{Lg}_K(\mathcal{O}_K^{\times})$의 $\mathbb{Z}$-기저일 때이다.
2. (로그 매장의 상) $\mathcal{O}_K^{\times}$의 원소의 길이 $\rho$인 열 $u_1, \dots, u_{\rho}$로서 $\operatorname{Lg}_K(u_1), \dots, \operatorname{Lg}_K(u_{\rho})$가 벡터공간 $\mathsf{W}_K$의 [[basis|기저]]인 것이 있다. $\operatorname{Lg}_K(\mathcal{O}_K^{\times})$에는 $\mathbb{Z}$-기저가 있고, 그 모든 $\mathbb{Z}$-기저는 길이가 $\rho$이고 $\mathsf{W}_K$의 기저이다.
3. (디리클레의 가역원 정리) $K$에는 기본 가역원계가 있고, $K$의 모든 기본 가역원계는 길이가 $\rho = r + s - 1$이다.
4. (지수의 계산) $\eta_1, \dots, \eta_{\rho}$가 기본 가역원계라 하자. $u = \zeta\,\eta_1^{a_1} \cdots \eta_{\rho}^{a_{\rho}}$, $v = \zeta'\,\eta_1^{b_1} \cdots \eta_{\rho}^{b_{\rho}}$($\zeta, \zeta' \in \mu(K)$)이고 $k$가 정수이면
   $$
   \begin{aligned}
   uv &= \zeta\zeta'\,\eta_1^{a_1 + b_1} \cdots \eta_{\rho}^{a_{\rho} + b_{\rho}}, \\
   u^k &= \zeta^k\,\eta_1^{k a_1} \cdots \eta_{\rho}^{k a_{\rho}}
   \end{aligned}
   $$
   이다. $u \in \mu(K)$인 것은 정확히 $a_1, \dots, a_{\rho}$가 모두 $0$일 때이다.
5. (가역원군이 유한할 때) 다음 네 조건은 서로 동치이다.
   - (가) $\mathcal{O}_K^{\times}$는 유한집합이다.
   - (나) $\rho = 0$이다.
   - (다) $\mathcal{O}_K^{\times} = \mu(K)$이다.
   - (라) $K = \iota(\mathbb{Q})$이거나, $K = \iota(\mathbb{Q})(\sqrt{d})$이고 $d < 0$인 제곱 인수가 없는 정수 $d$가 있다.
6. (바꾸기) $\eta_1, \dots, \eta_{\rho}$가 기본 가역원계이고, 각 $j$에서 $\zeta_j \in \mu(K)$이고 $e_j$가 $1$이거나 $-1$이면, $\zeta_1\eta_1^{e_1}, \dots, \zeta_{\rho}\eta_{\rho}^{e_{\rho}}$도 기본 가역원계이다.
7. (실이차체) $d > 0$이 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면 $\rho = 1$이다. [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 $\varepsilon_d$는 이 항목의 뜻에서도 기본 가역원이고, $K$의 기본 가역원은 정확히 $\varepsilon_d$, $-\varepsilon_d$, $\varepsilon_d^{-1}$, $-\varepsilon_d^{-1}$의 넷이다.
:::

:::english
Number fields and their degrees, the unit group $\mathcal{O}_K^{\times}$, the signature $(r, s)$, sequences of embeddings adapted to the signature, $\mu(K)$, the logarithmic embedding $\operatorname{Lg}_K$ and the subspace $\mathsf{W}_K$ are as in the corresponding entries. A $\mathbb{Z}$-basis is a basis, in the sense of modules, of an additive group regarded as a $\mathbb{Z}$-module. Powers with integer exponents are as in the entry on powers in a group.

**Setting.** $K$ is a number field of signature $(r, s)$ and $\rho = r + s - 1$. We fix a sequence $\sigma_1, \dots, \sigma_{r+s}$ of embeddings adapted to the signature, and $\operatorname{Lg}_K$ is the logarithmic embedding it determines.

**Definition.** Let $m$ be an integer that is at least $0$. A sequence $\eta_1, \dots, \eta_m$ of elements of $\mathcal{O}_K^{\times}$ is a **fundamental system of units** of $K$ exactly when for every $u \in \mathcal{O}_K^{\times}$ there is exactly one pair of $\zeta \in \mu(K)$ and a sequence of integers $a_1, \dots, a_m$ with
$$
u = \zeta\,\eta_1^{a_1} \cdots \eta_m^{a_m}.
$$
If $m = 0$, the right-hand side is $\zeta$. The only term of a fundamental system of units of length $1$ is called a **fundamental unit** of $K$. No sequence of embeddings occurs in this definition.

The following hold.

1. (A criterion by the logarithmic embedding) A sequence $\eta_1, \dots, \eta_m$ ($m \ge 0$) of elements of $\mathcal{O}_K^{\times}$ is a fundamental system of units exactly when $\operatorname{Lg}_K(\eta_1), \dots, \operatorname{Lg}_K(\eta_m)$ is a $\mathbb{Z}$-basis of the additive group $\operatorname{Lg}_K(\mathcal{O}_K^{\times})$.
2. (The image of the logarithmic embedding) There is a sequence $u_1, \dots, u_{\rho}$ of elements of $\mathcal{O}_K^{\times}$ of length $\rho$ such that $\operatorname{Lg}_K(u_1), \dots, \operatorname{Lg}_K(u_{\rho})$ is a basis of the vector space $\mathsf{W}_K$. The group $\operatorname{Lg}_K(\mathcal{O}_K^{\times})$ has a $\mathbb{Z}$-basis, and each of its $\mathbb{Z}$-bases has length $\rho$ and is a basis of $\mathsf{W}_K$.
3. (Dirichlet's unit theorem) $K$ has a fundamental system of units, and every fundamental system of units of $K$ has length $\rho = r + s - 1$.
4. (Computing with exponents) Let $\eta_1, \dots, \eta_{\rho}$ be a fundamental system of units. If $u = \zeta\,\eta_1^{a_1} \cdots \eta_{\rho}^{a_{\rho}}$, $v = \zeta'\,\eta_1^{b_1} \cdots \eta_{\rho}^{b_{\rho}}$ with $\zeta, \zeta' \in \mu(K)$, and $k$ is an integer, then $uv = \zeta\zeta'\,\eta_1^{a_1 + b_1} \cdots \eta_{\rho}^{a_{\rho} + b_{\rho}}$ and $u^k = \zeta^k\,\eta_1^{k a_1} \cdots \eta_{\rho}^{k a_{\rho}}$. We have $u \in \mu(K)$ exactly when $a_1, \dots, a_{\rho}$ are all $0$.
5. (When the unit group is finite) The following four conditions are equivalent.
   - (a) $\mathcal{O}_K^{\times}$ is a finite set.
   - (b) $\rho = 0$.
   - (c) $\mathcal{O}_K^{\times} = \mu(K)$.
   - (d) $K = \iota(\mathbb{Q})$, or $K = \iota(\mathbb{Q})(\sqrt{d})$ for some squarefree integer $d < 0$.
6. (Changing the system) If $\eta_1, \dots, \eta_{\rho}$ is a fundamental system of units, $\zeta_j \in \mu(K)$, and $e_j$ is $1$ or $-1$ for each $j$, then $\zeta_1\eta_1^{e_1}, \dots, \zeta_{\rho}\eta_{\rho}^{e_{\rho}}$ is also a fundamental system of units.
7. (Real quadratic fields) Let $d > 0$ be a squarefree integer other than $1$ and let $K$ be the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$. Then $\rho = 1$. The number $\varepsilon_d$ of the entry on the fundamental unit of a real quadratic field is a fundamental unit in the sense of this entry too, and the fundamental units of $K$ are exactly the four numbers $\varepsilon_d$, $-\varepsilon_d$, $\varepsilon_d^{-1}$, $-\varepsilon_d^{-1}$.
:::

## 직관

실이차체에서는 가역원이 모두 $\varepsilon_d$의 거듭제곱에 부호를 붙인 것이었습니다. 이 정리는 어느 수체에서나 같은 모양이 나온다고 말합니다. 다만 기본이 되는 가역원의 개수가 $1$이 아니라 $r + s - 1$이고, 부호 대신 $1$의 거듭제곱근이 붙습니다.

로그로 옮기면 곱의 표현은 정수를 계수로 하는 일차결합이 되고, 정리는 상 $\operatorname{Lg}_K(\mathcal{O}_K^{\times})$가 $\mathsf{W}_K$를 꽉 채우는 이산 부분군이라는 말이 됩니다. 이산이라는 것은 앞에서 보았습니다. 남는 것은 $\mathsf{W}_K$의 모든 방향으로 가역원이 충분히 있느냐는 물음입니다.

여기서 매장의 값이 하나만 큰 가역원을 씁니다. 자리마다 그 자리만 양수이고 나머지는 음수인 벡터를 하나씩 놓습니다. 자리 하나를 뺀 $\rho$개의 벡터는 일차독립입니다. 계수의 절댓값이 가장 큰 벡터의 자리에서 보면, 그 자리의 양수가 다른 벡터의 음수들로 지워지지 않기 때문입니다. 지워지지 않는다는 것은 좌표의 합이 $0$이라는 데서 나옵니다. 마지막 좌표까지 음수이므로 양수 하나가 나머지 $\rho - 1$개의 음수의 크기를 합한 것보다 큽니다.

## 증명

:::idea
(1)은 로그 매장의 핵이 $\mu(K)$라는 것을 풀어 쓴 것이다. (2)에서 매장의 값이 하나만 큰 가역원 $\rho$개를 모으고 행렬식으로 일차독립을 보인 뒤, 이산 부분군의 기저에 관한 정리를 쓴다. (3)은 (2)의 $\mathbb{Z}$-기저를 가역원으로 끌어올린 것이다.
:::

:::hint
$k = 1, \dots, \rho$마다 $k$번째 매장의 값만 큰 가역원 $u_k$를 잡는다. $\operatorname{Lg}_K(u_k)$의 좌표의 부호는 어떻게 되는가?
:::

:::hint
마지막 좌표를 버리고 만든 $\rho \times \rho$ 행렬에서 한 열의 합은 양수인가 음수인가?
:::

:::hint
행렬식이 $0$이면 전치행렬에 $0$이 아닌 해 $c$가 있다. $|c_j|$가 가장 큰 자리에서 등식을 본다.
:::

:::proof
$\Lambda = \operatorname{Lg}_K(\mathcal{O}_K^{\times})$로 두자.

**(1)** 가역원의 로그 매장의 (1)에 의해 $\zeta \in \mu(K)$와 정수 $a_1, \dots, a_m$에 대하여
$$
\begin{aligned}
&\operatorname{Lg}_K(\zeta\,\eta_1^{a_1} \cdots \eta_m^{a_m}) \\
&\quad = a_1\operatorname{Lg}_K(\eta_1) + \cdots \\
&\qquad + a_m\operatorname{Lg}_K(\eta_m)
\end{aligned}
$$
이다. $\operatorname{Lg}_K(\zeta) = 0$이기 때문이다. 가군의 일차독립과 기저의 (2)에 의해, $\operatorname{Lg}_K(\eta_1), \dots, \operatorname{Lg}_K(\eta_m)$이 $\Lambda$의 $\mathbb{Z}$-기저인 것은 정확히 $\Lambda$의 모든 원소가 이것들의 정수 계수의 일차결합으로 꼭 한 가지로 써질 때이다.

$\eta_1, \dots, \eta_m$이 기본 가역원계라 하자. $\Lambda$의 원소는 $\operatorname{Lg}_K(u)$의 꼴이므로 위의 식에 의해 일차결합으로 써진다. $\sum_j a_j\operatorname{Lg}_K(\eta_j) = \sum_j b_j\operatorname{Lg}_K(\eta_j)$이면 가역원의 로그 매장의 (3)에 의해 $\eta_1^{a_1} \cdots \eta_m^{a_m} = \zeta\,\eta_1^{b_1} \cdots \eta_m^{b_m}$인 $\zeta \in \mu(K)$가 있고, 표현이 한 가지이므로 모든 $j$에서 $a_j = b_j$이다.

거꾸로 $\mathbb{Z}$-기저라 하자. $u \in \mathcal{O}_K^{\times}$이면 $\operatorname{Lg}_K(u) = \sum_j a_j\operatorname{Lg}_K(\eta_j)$인 정수 $a_j$가 있고, 가역원의 로그 매장의 (3)에 의해 $u = \zeta\,\eta_1^{a_1} \cdots \eta_m^{a_m}$인 $\zeta \in \mu(K)$가 있다. 두 표현이 있으면 $\operatorname{Lg}_K$를 취해 지수가 모두 같음을 알고, 그러면 $\zeta$도 같다.

**(2)** $\rho = 0$이면 $\mathsf{W}_K = \{0\}$이고(가역원의 로그 매장의 (2)) 빈 열이 기저이다. $\rho \ge 1$이라 하자. [[units-with-one-large-conjugate|매장의 값이 하나만 큰 가역원]]의 (3)과 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해, $1 \le k \le \rho$인 모든 $k$에서 "$i \ne k$인 모든 $i \in \{1, \dots, r + s\}$에서 $|\sigma_i(u_k)| < 1$"인 $\mathcal{O}_K^{\times}$의 열 $u_1, \dots, u_{\rho}$가 있다. $\operatorname{Lg}_K(u_k)$의 $j$번째 좌표를 $l_{j,k}$라 하자. 매장의 값이 하나만 큰 가역원의 (4)에 의해 $l_{k,k} > 0$이고, $j \ne k$이면 $l_{j,k} < 0$이다. 좌표의 합은 $0$이므로 $1 \le k \le \rho$인 모든 $k$에서
$$
\sum_{j=1}^{\rho} l_{j,k} = -l_{r+s,\,k} > 0
$$
이다.

$1 \le j, k \le \rho$에서 $(j, k)$ 성분이 $l_{j,k}$인 $\rho \times \rho$ [[matrix|행렬]]을 $A$라 하고, $\det A = 0$이라 가정하자. [[transpose|전치행렬]] $A^T$에서 $\det A^T = 0$이므로([[determinant-of-transpose|전치행렬의 행렬식]]의 (1)) $A^T c = 0$이고 $c \ne 0$인 $c \in \mathbb{R}^{\rho}$가 있다([[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (b)). 유한집합 $\{|c_1|, \dots, |c_{\rho}|\}$의 최댓값이 $|c_p|$라 하자([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). $c_p \ne 0$이므로 $c$를 $c_p^{-1}c$로 바꾸어 $c_p = 1$이고 모든 $j$에서 $|c_j| \le 1$이라 해도 된다. $A^T c = 0$의 $p$번째 성분에서, $j \ne p$이면 $l_{j,p} < 0$이고 $c_j \le 1$이어서 $l_{j,p}c_j \ge l_{j,p}$이므로
$$
\begin{aligned}
0 &= \sum_{j=1}^{\rho} l_{j,p}\,c_j \\
&\ge \sum_{j=1}^{\rho} l_{j,p} > 0
\end{aligned}
$$
이다. 이것은 모순이다. 따라서 $\det A \ne 0$이다.

실수 $x_1, \dots, x_{\rho}$가 $x_1\operatorname{Lg}_K(u_1) + \cdots + x_{\rho}\operatorname{Lg}_K(u_{\rho}) = 0$을 만족하면 처음 $\rho$개의 좌표에서 $Ax = 0$이고, 행렬식과 가역성의 (3)의 (b)에 의해 $x = 0$이다. 따라서 이 열은 [[linear-independence|일차독립]]이다. 이 열이 생성하는 부분공간은 차원이 $\rho$이고 $\mathsf{W}_K$에 포함되며 $\dim \mathsf{W}_K = \rho$이므로 $\mathsf{W}_K$와 같다([[dimension-of-subspace|부분공간의 차원]]의 (4), (5)). 곧 이 열은 $\mathsf{W}_K$의 기저이다.

$\Lambda$는 $\mathbb{R}^{r+s}$의 이산 부분군이고 $\mathsf{W}_K$에 포함된다(가역원의 로그 매장의 (2), (4)의 (ii)). 둘째 문장은 [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (2)의 (ii)를 $V = \mathsf{W}_K$에 쓴 것이다.

**(3)** (2)에 의해 $\Lambda$에는 길이가 $\rho$인 $\mathbb{Z}$-기저 $y_1, \dots, y_{\rho}$가 있다. 유한 개의 존재를 하나의 열로 모으기의 (3)의 (i)에 의해 $\operatorname{Lg}_K(\eta_j) = y_j$인 $\mathcal{O}_K^{\times}$의 열 $\eta_1, \dots, \eta_{\rho}$가 있고, (1)에 의해 이것은 기본 가역원계이다. 어떤 기본 가역원계든 그 로그 매장의 값은 (1)에 의해 $\Lambda$의 $\mathbb{Z}$-기저이므로 (2)에 의해 길이가 $\rho$이다.

**(4)** $\mathcal{O}_K^{\times}$는 아벨군이므로 두 등식은 지수법칙이다. 가역원의 로그 매장의 (1)과 (3)에 의해 $u \in \mu(K)$인 것은 정확히 $\sum_j a_j\operatorname{Lg}_K(\eta_j) = 0$일 때이고, (1)에 의해 이것은 $a_1, \dots, a_{\rho}$가 모두 $0$이라는 것이다.

**(5)** (나)이면 (3)에 의해 빈 열이 기본 가역원계이므로 (다)이다. (다)이면 수체 안의 1의 거듭제곱근의 (1)에 의해 (가)이다. (나)가 아니면 $\rho \ge 1$이고, 기본 가역원계의 첫 항 $\eta_1$의 거듭제곱 $\eta_1^k$($k \in \mathbb{Z}$)는 표현이 한 가지이므로 모두 다르다. 따라서 $\mathcal{O}_K^{\times}$는 유한집합이 아니다. 곧 (가)이면 (나)이다.

(나)와 (라)가 동치임을 보이자. $r + s = 1$인 것은 정확히 $(r, s)$가 $(1, 0)$이거나 $(0, 1)$일 때이다. $(1, 0)$이면 차수가 $r + 2s = 1$이므로 $K = \iota(\mathbb{Q})$이고(수체의 (1)), $(0, 1)$이면 차수가 $2$이므로 $K = \iota(\mathbb{Q})(\sqrt{d})$인 $1$이 아닌 제곱 인수가 없는 정수 $d$가 있으며(수체의 (6)의 (ii)) 매장의 유형과 판별식의 부호의 (5)에 의해 $d < 0$이다. 거꾸로 (라)의 수체의 유형은 같은 (5)에 의해 $(1, 0)$이거나 $(0, 1)$이다.

**(6)** $\operatorname{Lg}_K(\zeta_j\eta_j^{e_j}) = e_j\operatorname{Lg}_K(\eta_j)$이다. $\mathbb{Z}$-기저의 항 몇 개의 부호를 바꾼 열은 $\mathbb{Z}$-기저이다. 일차결합의 계수의 부호를 그만큼 바꾸면 되기 때문이다. (1)에 의해 바꾼 열도 기본 가역원계이다.

**(7)** 유형이 $(2, 0)$이므로 $\rho = 1$이고, 수체 안의 1의 거듭제곱근의 (6)에 의해 $\mu(K) = \{1, -1\}$이다. 실이차체의 기본 가역원의 (5)는 모든 $u \in \mathcal{O}_K^{\times}$가 $\zeta\varepsilon_d^a$($\zeta \in \{1, -1\}$, $a \in \mathbb{Z}$)로 꼭 한 가지로 써진다는 것이므로 $\varepsilon_d$는 이 항목의 뜻에서 기본 가역원이다. (6)에 의해 나머지 셋도 그렇다. $\eta$가 기본 가역원이면 $\eta = \zeta\varepsilon_d^a$이고 $\varepsilon_d = \zeta'\eta^b$인 $\zeta, \zeta' \in \{1, -1\}$과 정수 $a$, $b$가 있다. (4)에 의해 $\varepsilon_d = \zeta'\zeta^b\varepsilon_d^{ab}$이고, 표현이 한 가지이므로 $ab = 1$이다. 따라서 $a$는 $1$이거나 $-1$이고 $\eta$는 넷 가운데 하나이다. 이 넷은 지수나 부호가 달라 서로 다르다.
:::

## 예시와 반례

:::example[ℚ(√3) 의 기본 가역원 넷]
$K = \iota(\mathbb{Q})(\sqrt{3})$에서 $\varepsilon_3 = 2 + \sqrt{3}$입니다. (7)에 의해 기본 가역원은 $2 + \sqrt{3}$, $-2 - \sqrt{3}$, $2 - \sqrt{3}$, $-2 + \sqrt{3}$의 넷입니다. $(2 + \sqrt{3})^2 = 7 + 4\sqrt{3}$은 가역원이지만 기본 가역원이 아닙니다. 이것의 거듭제곱에 부호를 붙인 것 가운데에는 $2 + \sqrt{3}$이 없습니다.
:::

:::example[차수가 4 인 수체의 ρ]
차수가 $4$이면 $r + 2s = 4$이므로 유형은 $(4, 0)$, $(2, 1)$, $(0, 2)$ 가운데 하나이고 $\rho$는 차례로 $3$, $2$, $1$입니다. $\iota(\mathbb{Q})(\omega_5)$에는 실매장이 없으므로 유형이 $(0, 2)$이고 $\rho = 1$입니다. 그래서 이 수체의 가역원은 모두 가역원 하나의 거듭제곱에 $\mu(K)$의 원소를 곱한 것입니다. $\mu(K)$의 원소는 $10$개입니다.
:::

:::example[로그 매장의 상이 일차독립인 두 가역원]
$\gamma$가 $X^3 - 3X + 1$의 근인 $K = \iota(\mathbb{Q})(\gamma)$의 유형은 $(3, 0)$이고 $\rho = 2$입니다. $\gamma(3 - \gamma^2) = 1$이므로 $\gamma$는 가역원입니다. $X^3 - 3X + 1$에 $X = Y + 1$을 넣으면 $Y^3 + 3Y^2 - 1$이므로 $\gamma - 1$은 $Y^2(Y + 3) = 1$을 만족하고 역시 가역원입니다. 근 $1.532$, $0.347$, $-1.879$의 차례로 로그를 취하면
$$
\begin{aligned}
&\operatorname{Lg}_K(\gamma) \\
&\quad \approx (0.427,\ -1.058,\ 0.631), \\
&\operatorname{Lg}_K(\gamma - 1) \\
&\quad \approx (-0.631,\ -0.427,\ 1.058)
\end{aligned}
$$
입니다. 한쪽이 다른 쪽의 실수배가 아니므로 $\mathsf{W}_K$의 기저입니다. 여기까지로는 이 둘이 기본 가역원계인지 알 수 없습니다. (1)의 판정에는 $\mathbb{R}$ 위의 기저가 아니라 상의 $\mathbb{Z}$-기저가 필요합니다.
:::

:::counterexample[W_K 의 기저를 주지만 기본 가역원계가 아닌 열]
$K = \iota(\mathbb{Q})(\sqrt{2})$에서 $u = (1 + \sqrt{2})^2 = 3 + 2\sqrt{2}$를 봅시다. $\operatorname{Lg}_K(u) \ne 0$이고 $\mathsf{W}_K$는 직선이므로 $\operatorname{Lg}_K(u)$는 $\mathsf{W}_K$의 기저입니다. 그러나 $1 + \sqrt{2}$는 $u$의 거듭제곱에 부호를 붙인 꼴이 아니므로 $u$는 기본 가역원이 아닙니다. $u$의 거듭제곱과 그 부호를 바꾼 것 전체는 $\mathcal{O}_K^{\times}$에서 지표가 $2$인 부분군입니다.
:::

:::counterexample[대각성분이 양수이고 나머지가 음수라는 것만으로는]
(2)의 증명에서 행렬 $A$가 가역인 것은 부호 때문만이 아닙니다. $\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$은 대각성분이 양수이고 나머지가 음수이지만 행렬식이 $0$입니다. 이 행렬은 열의 합이 $0$입니다. 증명에서는 버린 마지막 좌표가 음수여서 열의 합이 양수입니다.
:::

## 확인 질문

:::check[(2)에서 가역원을 r + s 개 모두 쓰면 더 큰 일차독립인 열을 얻을까요?]
아닙니다. 상은 차원이 $\rho = r + s - 1$인 $\mathsf{W}_K$ 안에 있으므로 $r + s$개의 벡터는 일차종속입니다. 자리마다 하나씩 잡은 $r + s$개 가운데 어느 $\rho$개를 골라도 $\mathsf{W}_K$의 기저입니다. 증명에서 마지막 자리를 뺀 것처럼 고르지 않은 자리를 빼면 되기 때문입니다.
:::

:::check[기본 가역원계는 하나뿐일까요?]
$\rho \ge 1$이면 아닙니다. (6)처럼 부호를 바꾸거나 $1$의 거듭제곱근을 곱해도 됩니다. $\rho \ge 2$이면 $\eta_1$을 $\eta_1\eta_2$로 바꾸어도 기본 가역원계입니다. $\eta_1 = (\eta_1\eta_2)\eta_2^{-1}$로 되돌릴 수 있기 때문입니다. $\rho = 0$이면 기본 가역원계는 빈 열 하나입니다.
:::

:::check[수체 K 가 수체 L 에 포함되면 가역원군의 ρ 는 K 쪽이 L 쪽보다 클 수 없을까요?]
그렇습니다. $\mathcal{O}_K^{\times} \subseteq \mathcal{O}_L^{\times}$이고, $K$의 기본 가역원계 $\eta_1, \dots, \eta_m$의 정수 거듭제곱의 곱은 지수가 모두 $0$일 때에만 $1$의 거듭제곱근입니다. $L$의 로그 매장으로 옮기면 $\mathbb{Z}$ 위에서 일차독립인 $m$개의 원소가 $L$의 상에 놓입니다. 상에는 길이가 $L$ 쪽의 $\rho$인 $\mathbb{Z}$-기저가 있으므로 $m$은 그 값을 넘지 못합니다. 같을 수는 있습니다. $\iota(\mathbb{Q})(\sqrt{5}) \subseteq \iota(\mathbb{Q})(\omega_5)$에서 두 값은 모두 $1$입니다.
:::

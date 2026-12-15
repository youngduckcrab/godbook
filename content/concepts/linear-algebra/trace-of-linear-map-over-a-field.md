---
title: 체 위의 선형사상의 대각합
title_en: Trace of a Linear Map over a Field
aliases: [선형사상의 대각합 (체), 유한차원 벡터공간의 대각합, 멱등 사상의 대각합, 불변 부분공간의 직합과 대각합, tr T, trace of a linear operator over a field]
kind: theorem
field: linear-algebra
msc: ["15A15", "15A04"]
level: undergrad
summary: 체 F 위의 유한차원 벡터공간 V 의 선형사상 T 에 대하여, 기저에 관한 행렬의 대각합은 기저에 무관하므로 그것을 T 의 대각합 tr T 로 정한다(V = {0} 이면 0). 대각합은 선형이고 합을 보존하며 tr(S∘T) = tr(T∘S), tr(λ i_V) = (dim V)·λ 이고, 동형사상으로 옮겨도 같다. V 가 T-불변 부분공간들의 내부 직합이면 tr T 는 제한한 사상들의 대각합의 합이고, 멱등 사상 P 의 대각합은 P 의 상의 차원(에 1 을 곱한 것)이다.
requires: [field, power-in-a-group, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, basis-extension-over-a-field, function-space-on-a-finite-set, integers-modulo-n, finite-integral-domain-is-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, subspace-sum-over-a-field, invariant-subspace-over-a-field, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, internal-direct-sum-of-submodules, mathematical-induction, trace-over-a-field, determinant-and-trace-of-linear-map]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "9장 Character Theory, Exercise 9.4, p.43; 3장 Maschke's Theorem, Definition 3.5, Lemma 3.6, Remark 3.7, p.18–19, Exercise 3.10, 3.11, p.20; 8장 Matrix Elements, Theorem 8.1 의 증명, p.42; 11장 Main Theorem of Character Theory, Exercise 11.21 의 힌트, p.52"
    checked: original
    note: "출처 Exercise 9.4(p.43)는 지표가 잘 정의된다는 것, 곧 표현 행렬의 대각합이 기저에 무관하다는 것을 보이라는 연습문제이고, 출처 9장은 선형사상의 대각합을 정의 없이 쓴다. 이 항목의 (1)이 그 사실이다. Definition 3.5(p.18)는 π² = π 인 선형사상을 projection 이라 하고, Lemma 3.6(p.18)은 V = ker π ⊕ Im π 이며 π 가 Im π 위에서 항등이라는 것을 증명한다. Remark 3.7(p.18–19)은 적당한 기저에서 π 의 행렬이 diag{0, …, 0, 1, …, 1} 이라고 적는다. 이 항목의 (6)은 그 분해를 다시 증명하고 대각합이 상의 차원이라는 것을 더해 진술한다. Exercise 3.10(p.20)은 V = W ⊕ W′ 에서 π(w + w′) = w 가 핵 W′, 상 W 인 projection 이라고 쓰고, Exercise 3.11 의 (2)(p.20)는 x축 위로의 사영을 여공간 y축과 직선 x = y 에 따라 적어 보게 한다. 예 '평면에서 한 직선 위로의 사영' 은 직선 x + y = 0 을 따라 x축 위로 가는 사영이고, 같은 발상이다. Theorem 8.1 의 증명(p.42)은 T⁰ = λ·Id 에서 n·λ = tr(T⁰) 를 쓴다. 이 항목의 (3)의 tr(λ i_V) = (dim V)·λ 가 그 계산이다. Exercise 11.21 의 힌트(p.52)는 치환행렬의 대각합이 고정점의 개수라고 쓴다. 예 'ℤ₂ 위의 함수 공간에서 맞바꾸는 사상'의 대각합 0 은 고정점이 없는 그 경우이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.1절 Maschke's Theorem, Theorem 3.1 의 증명, p.33; 3.5절 Orthogonality of characters, Theorem 3.8 의 증명, p.37"
    checked: original
    note: "출처 Theorem 3.1 의 증명(p.33)은 P|_W = Id 이고 P(V) ⊆ W 이므로 P² = P 이고 V = W ⊕ ker P 라고 쓴다. 이 항목의 (6)의 (i)이 그 분해이다. Theorem 3.8 의 증명(p.37)은 P = (1/|G|) Σ_{g∈G} g 가 X 를 X^G 위로 보내는 사영이라고 한 뒤, 그 대각합을 X^G 의 차원으로 쓴다. 사영의 대각합이 상의 차원이라는 것을 출처는 따로 진술하지 않는다. 이 항목의 (6)이 그 사실이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 순열 사상 L_σ 를 (7)로 진술에 올렸다"
added: 2026-12-15
---

:::statement
$F$는 [[field|체]]이고 $V$는 $F$ 위의 유한차원 벡터공간이다. 기저와 좌표, 차원 $\dim_F$, 선형사상과 동형사상, $L(V, V)$와 그 연산, 항등함수 $i_V$, 영사상 $o$, 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[basis-over-a-field|체 위의 기저와 좌표]], [[dimension-over-a-field|체 위의 차원]], [[linear-maps-over-a-field|체 위의 선형사상과 핵]], [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 것이다. 행렬의 대각합은 [[trace-over-a-field|체 위의 대각합]], 부분공간의 합 $U + W$는 [[subspace-sum-over-a-field|체 위의 부분공간의 합]], $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간]], 정수배 $q \cdot a$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다.

1. (기저와 무관) $\dim_F V = n \ge 1$이고 $T \in L(V, V)$이면, $V$의 기저 $\mathcal{A}$, $\mathcal{B}$에 대하여 $\operatorname{tr} [T]_{\mathcal{A}} = \operatorname{tr} [T]_{\mathcal{B}}$이다.

**선형사상의 대각합.** $T \in L(V, V)$라 하자. $\dim_F V \ge 1$이면 $V$의 기저 $\mathcal{B}$를 하나 잡아 $\operatorname{tr} T = \operatorname{tr} [T]_{\mathcal{B}}$로 정한다. (1)에 의해 이 값은 기저에 무관하다. $\dim_F V = 0$이면 $\operatorname{tr} T = 0$으로 정한다. $\operatorname{tr} T$를 $T$의 **대각합**(trace)이라 한다.

다음이 성립한다. $S, T \in L(V, V)$이고 $\alpha, \lambda \in F$이다.

2. ($F^n$) $n$이 자연수이고 $A \in M_{n \times n}(F)$이면 $\operatorname{tr} T_A = \operatorname{tr} A$이다.
3. (선형성, 합성, 스칼라 사상)
   - (i) $\operatorname{tr}(S + T) = \operatorname{tr} S + \operatorname{tr} T$이고 $\operatorname{tr}(\alpha T) = \alpha \operatorname{tr} T$이다. 곧 $T$에서의 값이 $\operatorname{tr} T$인 함수 $L(V, V) \to F$는 $F$-선형사상이다. 따라서 $X$가 유한집합이고 $x$에서의 값이 $T_x$인 함수 $X \to L(V, V)$가 있으면 $\operatorname{tr} \sum_{x \in X} T_x = \sum_{x \in X} \operatorname{tr} T_x$이다(합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것).
   - (ii) $\operatorname{tr}(S \circ T) = \operatorname{tr}(T \circ S)$이다.
   - (iii) $\operatorname{tr}(\lambda\, i_V) = (\dim_F V) \cdot \lambda$이다. 특히 $\operatorname{tr} i_V = (\dim_F V) \cdot 1$이고 $\operatorname{tr} o = 0$이다.
4. (동형사상으로 옮기기) $W$가 $F$ 위의 벡터공간이고 $R : V \to W$가 동형사상이면 $R \circ T \circ R^{-1} \in L(W, W)$이고 $\operatorname{tr}(R \circ T \circ R^{-1}) = \operatorname{tr} T$이다. 특히 $R \in L(V, V)$가 동형사상이면 $\operatorname{tr}(R \circ T \circ R^{-1}) = \operatorname{tr} T$이다.
5. (불변 부분공간의 직합)
   - (i) $W$, $W'$이 $V$의 $T$-불변 부분공간이고 $W + W' = V$, $W \cap W' = \{0_V\}$이면
     $$
     \operatorname{tr} T = \operatorname{tr}(T|_W) + \operatorname{tr}(T|_{W'})
     $$
     이고 $\dim_F V = \dim_F W + \dim_F W'$이다.
   - (ii) $k$가 $0$ 이상인 정수이고 $W_1, \dots, W_k$가 $V$의 $T$-불변 부분공간의 열이며, $V$가 ([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $F$-가군으로 보아) $W_1, \dots, W_k$의 [[internal-direct-sum-of-submodules|내부 직합]]이면
     $$
     \operatorname{tr} T = \sum_{i=1}^{k} \operatorname{tr}(T|_{W_i})
     $$
     이고 $\dim_F V = \sum_{i=1}^{k} \dim_F W_i$이다. 오른쪽 둘째 합은 정수의 합이다.
6. (멱등 사상) $P \in L(V, V)$가 $P \circ P = P$를 만족한다고 하자.
   - (i) 모든 $v \in \operatorname{Ran} P$에서 $Pv = v$이고, $\operatorname{Ker} P$와 $\operatorname{Ran} P$는 $P$-불변이며 $\operatorname{Ker} P + \operatorname{Ran} P = V$, $\operatorname{Ker} P \cap \operatorname{Ran} P = \{0_V\}$이다.
   - (ii) $\operatorname{tr} P = (\dim_F \operatorname{Ran} P) \cdot 1$이다.
   - (iii) $i_V - P$도 $(i_V - P) \circ (i_V - P) = i_V - P$를 만족하고 $\operatorname{Ran}(i_V - P) = \operatorname{Ker} P$이며 $\operatorname{tr}(i_V - P) = (\dim_F \operatorname{Ker} P) \cdot 1$이다.
7. (실수의 경우) $F = \mathbb{R}$이고 $V$가 [[vector-space|벡터공간]]이며 $\dim V \ge 1$이면, 이 항목의 $\operatorname{tr} T$는 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 $\operatorname{tr} T$와 같다.
:::

:::english
$F$ is a field and $V$ is a finite-dimensional vector space over $F$. Bases and coordinates, dimension $\dim_F$, linear maps and isomorphisms, $L(V, V)$ and its operations, the identity $i_V$, the zero map $o$, and matrices $[T]_{\mathcal{B}}$ with respect to bases are as in the entries on bases and coordinates over a field, dimension over a field, linear maps over a field, matrices and linear maps over a field, and matrices with respect to bases over a field. The trace of a matrix is that of the entry on the trace over a field, sums $U + W$ of subspaces are as in the entry on sums of subspaces over a field, invariant subspaces and restrictions $T|_E$ are as in the entry on invariant subspaces over a field, and integer multiples $q \cdot a$ are those of item (4) of the entry on powers in a group.

1. (Independence of the basis) If $\dim_F V = n \ge 1$ and $T \in L(V, V)$, then $\operatorname{tr} [T]_{\mathcal{A}} = \operatorname{tr} [T]_{\mathcal{B}}$ for bases $\mathcal{A}$, $\mathcal{B}$ of $V$.

**Trace of a linear map.** Let $T \in L(V, V)$. If $\dim_F V \ge 1$, choose a basis $\mathcal{B}$ of $V$ and define $\operatorname{tr} T = \operatorname{tr} [T]_{\mathcal{B}}$; by (1) this does not depend on the basis. If $\dim_F V = 0$, define $\operatorname{tr} T = 0$. $\operatorname{tr} T$ is called the **trace** of $T$.

The following hold, where $S, T \in L(V, V)$ and $\alpha, \lambda \in F$.

2. ($F^n$) If $n$ is a natural number and $A \in M_{n \times n}(F)$, then $\operatorname{tr} T_A = \operatorname{tr} A$.
3. (Linearity, composition, scalar maps)
   - (i) $\operatorname{tr}(S + T) = \operatorname{tr} S + \operatorname{tr} T$ and $\operatorname{tr}(\alpha T) = \alpha \operatorname{tr} T$; that is, the function $L(V, V) \to F$ with value $\operatorname{tr} T$ at $T$ is $F$-linear. Hence, if $X$ is a finite set and there is a function $X \to L(V, V)$ with value $T_x$ at $x$, then $\operatorname{tr} \sum_{x \in X} T_x = \sum_{x \in X} \operatorname{tr} T_x$ (sums as in the entry on sums over a finite set with values in an abelian group).
   - (ii) $\operatorname{tr}(S \circ T) = \operatorname{tr}(T \circ S)$.
   - (iii) $\operatorname{tr}(\lambda\, i_V) = (\dim_F V) \cdot \lambda$. In particular $\operatorname{tr} i_V = (\dim_F V) \cdot 1$ and $\operatorname{tr} o = 0$.
4. (Transport by isomorphisms) If $W$ is a vector space over $F$ and $R : V \to W$ is an isomorphism, then $R \circ T \circ R^{-1} \in L(W, W)$ and $\operatorname{tr}(R \circ T \circ R^{-1}) = \operatorname{tr} T$. In particular, if $R \in L(V, V)$ is an isomorphism, then $\operatorname{tr}(R \circ T \circ R^{-1}) = \operatorname{tr} T$.
5. (Direct sums of invariant subspaces)
   - (i) If $W$, $W'$ are $T$-invariant subspaces of $V$ with $W + W' = V$ and $W \cap W' = \{0_V\}$, then
     $$
     \operatorname{tr} T = \operatorname{tr}(T|_W) + \operatorname{tr}(T|_{W'})
     $$
     and $\dim_F V = \dim_F W + \dim_F W'$.
   - (ii) If $k$ is an integer $\ge 0$, $W_1, \dots, W_k$ is a sequence of $T$-invariant subspaces of $V$, and $V$ (viewed as an $F$-module by item (1) of the entry on modules, vector spaces and abelian groups) is the internal direct sum of $W_1, \dots, W_k$, then
     $$
     \operatorname{tr} T = \sum_{i=1}^{k} \operatorname{tr}(T|_{W_i})
     $$
     and $\dim_F V = \sum_{i=1}^{k} \dim_F W_i$, the last sum being a sum of integers.
6. (Idempotent maps) Let $P \in L(V, V)$ satisfy $P \circ P = P$.
   - (i) $Pv = v$ for all $v \in \operatorname{Ran} P$; $\operatorname{Ker} P$ and $\operatorname{Ran} P$ are $P$-invariant; $\operatorname{Ker} P + \operatorname{Ran} P = V$ and $\operatorname{Ker} P \cap \operatorname{Ran} P = \{0_V\}$.
   - (ii) $\operatorname{tr} P = (\dim_F \operatorname{Ran} P) \cdot 1$.
   - (iii) $i_V - P$ also satisfies $(i_V - P) \circ (i_V - P) = i_V - P$, $\operatorname{Ran}(i_V - P) = \operatorname{Ker} P$, and $\operatorname{tr}(i_V - P) = (\dim_F \operatorname{Ker} P) \cdot 1$.
7. (The real case) If $F = \mathbb{R}$, $V$ is a vector space, and $\dim V \ge 1$, then $\operatorname{tr} T$ of this entry equals $\operatorname{tr} T$ of the entry on the determinant and trace of a linear map.
:::

## 직관

선형사상은 좌표를 잡아야 행렬로 적을 수 있고, 좌표를 바꾸면 행렬은 $Q^{-1}AQ$로 바뀝니다. 그런데 행렬의 대각합은 이 바꿈에서 변하지 않으므로, 대각합은 좌표가 아니라 사상 자체에 붙은 수입니다. 같은 물건의 무게를 어느 저울로 재어도 같은 것과 비슷합니다.

(5)와 (6)은 이 수를 조각으로 나누어 셀 수 있다는 말입니다. 공간이 $T$가 각자 안에서만 움직이는 두 방으로 나뉘면, $T$의 대각합은 두 방에서 잰 대각합의 합입니다. 사영 $P$는 한 방에서는 아무것도 하지 않고(항등), 다른 방은 통째로 지우므로(영사상), 대각합은 "남기는 방의 차원"만큼의 $1$입니다. 복소수 위의 표현론에서는 이것으로 고정된 벡터의 공간의 차원을 대각합의 평균으로 계산합니다.

## 증명

:::idea
(1)은 기저 바꿈 공식 $[T]_{\mathcal{A}} = Q^{-1}[T]_{\mathcal{B}}Q$와 행렬의 대각합이 닮음에서 변하지 않는다는 것입니다. (3), (4)는 행렬로 옮겨 행렬의 대각합의 성질을 쓰면 됩니다. (5)의 (i)은 두 조각의 기저를 이어 붙인 기저를 쓰면, $T$의 행렬의 대각성분이 앞쪽은 $T|_W$의 행렬의 대각성분, 뒤쪽은 $T|_{W'}$의 것이 된다는 계산입니다. 조각이 여럿이면 끝 조각을 떼어 귀납하고, 멱등 사상은 $\operatorname{Ker} P$와 $\operatorname{Ran} P$로 나눈 (5)의 (i)입니다.
:::

:::hint
(5)의 (i)에서 $W$의 기저 $u_1, \dots, u_p$와 $W'$의 기저 $w_1, \dots, w_q$를 이어 붙인 기저 $\mathcal{C}$를 쓰면, $k \le p$일 때 $Tu_k$는 $u_1, \dots, u_p$만으로 쓰입니다. 이것이 $[T]_{\mathcal{C}}$의 $k$번째 열의 아래쪽 $q$개 성분이 $0$이라는 뜻입니다.
:::

:::hint
조각의 차원이 $0$인 경우는 행렬이 없으므로 따로 봅니다. $W = \{0_V\}$이면 $W' = V$이고 $T|_{W'} = T$입니다.
:::

:::proof
**1의 증명.** [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (6)에 의해 가역인 $Q$가 있어 $[T]_{\mathcal{A}} = Q^{-1}[T]_{\mathcal{B}}Q$이고, [[trace-over-a-field|체 위의 대각합]]의 (4)에 의해 두 대각합은 같다. 기저가 있으므로([[dimension-over-a-field|체 위의 차원]]의 (4)) 정의의 $\operatorname{tr} T$가 정해진다.

**2의 증명.** 체 위의 기저에 관한 행렬의 (8)에 의해 표준기저 $\mathcal{E}$에 관한 $T_A$의 행렬은 $[T_A]$이고, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)에 의해 $[T_A] = A$이다.

**3의 증명.** $\dim_F V = 0$이면 대각합은 모두 $0$이고, [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $0 \cdot \lambda = 0$이므로 모든 등식이 $0 = 0$이다. $\dim_F V = n \ge 1$이고 $\mathcal{B}$가 기저라 하자. (i) 체 위의 기저에 관한 행렬의 (4)에 의해 $[S + T]_{\mathcal{B}} = [S]_{\mathcal{B}} + [T]_{\mathcal{B}}$, $[\alpha T]_{\mathcal{B}} = \alpha[T]_{\mathcal{B}}$이고, 체 위의 대각합의 (1)에 의해 두 등식이 나온다. 선형사상은 덧셈군 사이의 군 준동형이므로 마지막 문장은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)이다. (ii) 체 위의 기저에 관한 행렬의 (4)에 의해 $[S \circ T]_{\mathcal{B}} = [S]_{\mathcal{B}}[T]_{\mathcal{B}}$이고 $[T \circ S]_{\mathcal{B}} = [T]_{\mathcal{B}}[S]_{\mathcal{B}}$이므로 체 위의 대각합의 (3)이다. (iii) 그 (4)에 의해 $[\lambda\, i_V]_{\mathcal{B}} = \lambda I_n$이고, 체 위의 대각합의 (2)에 의해 그 대각합은 $n \cdot \lambda$이다. $\lambda = 1$과 $\lambda = 0$($0\,i_V = o$)이 특수한 경우이다.

**4의 증명.** $R^{-1}$은 선형이므로([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)) 그 (1)에 의해 합성 $R \circ T \circ R^{-1}$은 $L(W, W)$의 원소이다. 그 (4)에 의해 $\dim_F W = \dim_F V$이다. 이 차원이 $0$이면 두 대각합은 $0$이다. $n \ge 1$이고 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 기저라 하자. 그 (4)에 의해 $R\mathcal{B} = Rb_1, \dots, Rb_n$은 $W$의 기저이다. $H = [T]_{\mathcal{B}}$라 하면 체 위의 기저에 관한 행렬의 (2)에 의해 $Tb_k = \sum_{j=1}^{n} h_{j,k} b_j$이고, 체 위의 선형사상과 핵의 (1)에 의해
$$
\begin{aligned}
(R \circ T \circ R^{-1})(Rb_k) &= R(Tb_k) \\
&= \sum_{j=1}^{n} h_{j,k}\,Rb_j
\end{aligned}
$$
이다. 체 위의 기저에 관한 행렬의 (1)에 의해 $(R \circ T \circ R^{-1})(Rb_k)$의 $R\mathcal{B}$에 관한 좌표벡터는 $H$의 $k$번째 열이고, 그 (2)에 의해 $[R \circ T \circ R^{-1}]_{R\mathcal{B}}$의 $k$번째 열도 그 좌표벡터이다. 그래서 $[R \circ T \circ R^{-1}]_{R\mathcal{B}} = H$이고 두 대각합은 같다.

**5의 (i)의 증명.** $p = \dim_F W$, $q = \dim_F W'$라 하자([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 유한차원 공간의 부분공간은 유한차원이다). 체 위의 불변 부분공간의 (3)의 (i)에 의해 $T|_W \in L(W, W)$, $T|_{W'} \in L(W', W')$이다.

$p = 0$이면 체 위의 차원의 (6)에 의해 $W = \{0_V\}$이고, $V = W + W' = W'$이므로 $T|_{W'} = T$이며 $\operatorname{tr}(T|_W) = 0$이다. 그래서 등식은 $\operatorname{tr} T = 0 + \operatorname{tr} T$이고 $\dim_F V = 0 + q$이다. $q = 0$인 경우도 같다.

$p, q \ge 1$이라 하자. $u_1, \dots, u_p$를 $W$의 기저, $w_1, \dots, w_q$를 $W'$의 기저라 하고, 이어 붙인 열 $\mathcal{C} = c_1, \dots, c_{p+q}$($k \le p$이면 $c_k = u_k$, $k = p + l$이면 $c_k = w_l$)를 두면, [[subspace-sum-over-a-field|체 위의 부분공간의 합]]의 (5)의 (ii)에 의해 $\mathcal{C}$는 $W + W' = V$의 기저이다. 그래서 $\dim_F V = p + q$이다. $H = [T|_W]$와 $H' = [T|_{W'}]$를 각각 두 기저에 관한 행렬이라 하자. 체 위의 기저에 관한 행렬의 (2)에 의해 $k \le p$이면 $Tc_k = Tu_k = \sum_{j=1}^{p} h_{j,k} u_j$이고, 이것은 $j \le p$에서 $h_{j,k}$, $j > p$에서 $0$을 계수로 하는 $c_1, \dots, c_{p+q}$의 일차결합이다. 좌표는 하나뿐이므로([[basis-over-a-field|체 위의 기저와 좌표]]의 (1)) $[T]_{\mathcal{C}}$의 $(k, k)$ 성분은 $h_{k,k}$이다. 같은 방법으로 $k = p + l$($1 \le l \le q$)이면 $Tc_k = Tw_l = \sum_{i=1}^{q} h'_{i,l} w_i$이므로 $(k, k)$ 성분은 $h'_{l,l}$이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (4)와 (5)에 의해
$$
\begin{aligned}
\operatorname{tr} [T]_{\mathcal{C}} &= \sum_{k=1}^{p} h_{k,k} + \sum_{k=p+1}^{p+q} h'_{k-p,\,k-p} \\
&= \operatorname{tr} H + \operatorname{tr} H'
\end{aligned}
$$
이고, 이것이 등식이다.

**5의 (ii)의 증명.** $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보이되, "임의의 유한차원 $V$와 $T$에 대하여"를 귀납 명제에 넣는다. [[submodule|부분가군]]의 (7)에 의해 $F$-가군 $V$의 부분가군은 부분공간이고, [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 합 $N + P$는 부분공간의 합 $N + P$와 같은 집합이다. $k = 0$이면 [[internal-direct-sum-of-submodules|내부 직합]]의 (4)에 의해 $V = \{0_V\}$이고, 양쪽은 $0$이다(빈 합). $k = 1$이면 같은 (4)에 의해 $W_1 = V$이고 $T|_{W_1} = T$이다. $k \ge 2$이고 $k - 1$에서 성립한다고 하자. $U = W_1 + \cdots + W_{k-1}$로 두면 내부 직합의 (7)에 의해 $V$는 $U$, $W_k$의 내부 직합이고 $U$는 $W_1, \dots, W_{k-1}$의 내부 직합이다. 내부 직합의 (3)에 의해 $U + W_k = V$, $U \cap W_k = \{0_V\}$이다. $U$의 원소는 $y_1 + \cdots + y_{k-1}$($y_i \in W_i$) 꼴이고 $T(y_1 + \cdots + y_{k-1}) = Ty_1 + \cdots + Ty_{k-1}$에서 $Ty_i \in W_i$이므로 $U$는 $T$-불변이다. (i)에 의해 $\operatorname{tr} T = \operatorname{tr}(T|_U) + \operatorname{tr}(T|_{W_k})$이고 $\dim_F V = \dim_F U + \dim_F W_k$이다. 각 $W_i$($i \le k - 1$)는 $U$의 부분집합이고 $V$의 $T$-불변 부분공간이므로, 체 위의 불변 부분공간의 (3)의 (v)에 의해 $U$의 $T|_U$-불변 부분공간이고 $(T|_U)|_{W_i} = T|_{W_i}$이다. 귀납 가정을 $U$와 $T|_U$에 쓰면 $\operatorname{tr}(T|_U) = \sum_{i=1}^{k-1} \operatorname{tr}(T|_{W_i})$, $\dim_F U = \sum_{i=1}^{k-1} \dim_F W_i$이고, 환의 유한 합의 (2)에 의해 결론이 나온다.

**6의 증명.** (i) $v \in \operatorname{Ran} P$이면 $v = Pu$인 $u$가 있고 $Pv = P(Pu) = (P \circ P)u = Pu = v$이다. 체 위의 불변 부분공간의 (1)의 (iii)에 의해 $\operatorname{Ker} P$와 $\operatorname{Ran} P$는 $P$-불변이다. $v \in V$이면 $v = (v - Pv) + Pv$이고 $P(v - Pv) = Pv - Pv = 0_V$이므로 $v \in \operatorname{Ker} P + \operatorname{Ran} P$이다. $v \in \operatorname{Ker} P \cap \operatorname{Ran} P$이면 $v = Pv = 0_V$이다.

(ii) (i)에 의해 $P|_{\operatorname{Ran} P} = i_{\operatorname{Ran} P}$이고 $P|_{\operatorname{Ker} P}$는 영사상이다. (5)의 (i)과 (3)의 (iii)을 $\operatorname{Ran} P$와 $\operatorname{Ker} P$ 위에서 쓰면 $\operatorname{tr} P = (\dim_F \operatorname{Ran} P) \cdot 1 + 0$이다.

(iii) 체 위의 행렬과 선형사상의 (2)에 의해 $(i_V - P) \circ (i_V - P) = i_V - P - P + P \circ P = i_V - P$이다. $v \in \operatorname{Ker} P$이면 $(i_V - P)v = v$이므로 $v \in \operatorname{Ran}(i_V - P)$이고, 거꾸로 $P(v - Pv) = 0_V$이므로 $\operatorname{Ran}(i_V - P) \subseteq \operatorname{Ker} P$이다. (ii)를 멱등 사상 $i_V - P$에 쓰면 마지막 등식이다.

**7의 증명.** 체 위의 차원의 (7)에 의해 $V$는 $\mathbb{R}$ 위에서 유한차원이고 두 쪽의 차원이 같다. [[basis-over-a-field|체 위의 기저와 좌표]]의 (7), 체 위의 선형사상과 핵의 (9), 체 위의 기저에 관한 행렬의 (10)에 의해 기저와 선형사상과 $[T]_{\mathcal{B}}$가 두 쪽에서 같고, 체 위의 대각합의 (7)에 의해 그 대각합도 같다. 두 항목 모두 $\operatorname{tr} T$를 $\operatorname{tr} [T]_{\mathcal{B}}$로 정하므로 같다. $\blacksquare$
:::

## 예시와 반례

:::example[평면에서 한 직선 위로의 사영]
$F = \mathbb{R}$, $V = \mathbb{R}^2$이고 $A$가 첫째 행이 $(1, 1)$, 둘째 행이 $(0, 0)$인 행렬이라 합시다. $A^2 = A$이므로 $P = T_A$는 멱등이고, (2)에 의해 $\operatorname{tr} P = 1 + 0 = 1$입니다. $\operatorname{Ran} P$는 $(1, 0)$이 생성하는 $1$차원 공간이고 $\operatorname{Ker} P$는 $(1, -1)$이 생성하는 $1$차원 공간이므로 (6)의 (ii), (iii)과 맞습니다. 기저 $(1, 0)$, $(1, -1)$에 관한 $P$의 행렬은 $\operatorname{diag}(1, 0)$이고, 대각합은 역시 $1$입니다.
:::

:::example[ℤ₂ 위의 함수 공간에서 맞바꾸는 사상]
$X = \{[0], [1]\}$이고 $V = \mathbb{R}^X$([[function-space-on-a-finite-set|유한집합 위의 함수 공간]])에서 $T$가 $e_{[0]}$과 $e_{[1]}$을 맞바꾸는 선형사상이라 합시다. 기저 $e_{[0]}, e_{[1]}$에 관한 행렬은 첫째 행이 $(0, 1)$, 둘째 행이 $(1, 0)$이므로 $\operatorname{tr} T = 0$입니다. $W = \operatorname{span}_{\mathbb{R}}(e_{[0]} + e_{[1]})$에서 $T$는 항등이고 $W' = \operatorname{span}_{\mathbb{R}}(e_{[0]} - e_{[1]})$에서 $T$는 $-1$배이며, 두 직선은 $T$-불변이고 (5)의 (i)의 조건을 만족합니다. (5)의 (i)에 의해 $\operatorname{tr} T = 1 + (-1) = 0$으로 같습니다.
:::

:::counterexample[겹치는 두 불변 부분공간]
(5)의 (i)에서 $W \cap W' = \{0_V\}$라는 조건이 쓰입니다. $V = \mathbb{R}^1$, $T = i_V$, $W = W' = V$이면 $W$, $W'$은 둘 다 $T$-불변이고 $W + W' = V$이지만 $W \cap W' = V \ne \{0\}$입니다. 이때 $\operatorname{tr} T = 1$인데 $\operatorname{tr}(T|_W) + \operatorname{tr}(T|_{W'}) = 2$이고, $\dim V = 1$인데 $\dim W + \dim W' = 2$입니다. 겹친 부분을 두 번 센 것입니다.
:::

## 확인 질문

:::check[$V$의 차원이 $5$이고 $P \circ P = P$이며 $\operatorname{tr} P = 2$인 실수 위의 사상 $P$의 핵의 차원은 무엇인가?]
(6)의 (ii)에 의해 $\dim \operatorname{Ran} P = 2$이고, (6)의 (i)과 (5)의 (i)에 의해 $\dim \operatorname{Ker} P = 5 - 2 = 3$입니다. (6)의 (iii)으로 $\operatorname{tr}(i_V - P) = 5 - 2 = 3$인 것과도 맞습니다.
:::

:::check[체 $\mathbb{Z}_2$([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)) 위에서 $\operatorname{tr} P = 0$인 멱등 사상 $P$의 상의 차원이 $0$이어야 하는가?]
아닙니다. (6)의 (ii)는 $\operatorname{tr} P = (\dim \operatorname{Ran} P) \cdot 1$이고, $\mathbb{Z}_2$에서 $2 \cdot [1] = [0]$입니다. 예를 들어 $V = \mathbb{Z}_2^2$에서 $P = i_V$이면 $\operatorname{tr} P = [0]$이지만 상의 차원은 $2$입니다. 대각합에서 차원을 되읽으려면 체에서 $1$을 더한 횟수가 구별되어야 합니다.
:::

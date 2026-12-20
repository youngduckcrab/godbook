---
title: 조각을 옮기는 사상의 대각합
title_en: Trace of a Map that Permutes Blocks
aliases: [부분공간의 족의 내부 직합, 족의 내부 직합, 조각을 옮기는 선형사상, 블록을 옮기는 사상의 대각합, trace of a block-permuting map, internal direct sum of a family of subspaces]
kind: theorem
field: linear-algebra
msc: ["15A04"]
level: undergrad
summary: "유한집합 I 를 첨수로 하는 부분공간 V_i 의 족에 대하여, V 의 모든 벡터가 V_i 의 원소들의 합으로 한 가지로만 쓰이는 것은 아무 나열로 늘어놓은 열이 내부 직합인 것과 같다. 이때 선형사상 T 가 각 V_i 를 V_{π(i)} 안으로 보내면(π : I → I 는 아무 함수), T 의 대각합은 π(i) = i 인 조각에서만 생기고 그 조각들 위의 대각합의 합이다."
requires: [set, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, invariant-subspace-over-a-field, modules-vector-spaces-and-abelian-groups, direct-sum-of-modules, internal-direct-sum-of-submodules, sum-over-a-finite-set-in-an-abelian-group, trace-of-linear-map-over-a-field, function-space-on-a-finite-set, symmetric-group, general-linear-group-of-a-vector-space]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.9절 The Mackey formula, Theorem 4.32 의 증명 (p.55–56)"
    checked: original
    note: "출처 Theorem 4.32 의 증명(p.55–56)은 유도 표현을 오른쪽 잉여류 σ 마다의 부분공간 V_σ 의 직합으로 쓰고, χ(g) 를 'the trace of the diagonal block of ρ(g) corresponding to V_σ' 의 합으로 나눈 뒤 'χ_σ(g) = 0 if σ ≠ σg' 라고 적는다. 이 항목의 (3)은 그 셈을 유한집합을 첨수로 하는 내부 직합과 조각을 옮기는 아무 선형사상으로 떼어 낸 것이고, 증명은 기저와 행렬 대신 성분 사상 P_i 와 대각합의 성질로 한다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "17장 Induced Representation, Proposition 17.2 (4)와 증명 (p.79–80); 18장 Character of the Induced Representation, Theorem 18.1 의 증명 (p.83); 11장 Exercise 11.21 의 힌트 (p.52); 12장 Exercise 12.14 (p.61)"
    checked: original
    note: "출처 Theorem 18.1 의 증명(p.83)은 V = s_1W ⊕ ⋯ ⊕ s_rW 의 기저로 행렬을 쓰고 'When g.s_iW ≠ s_iW it contributes 0 to the trace.' 라고 적어, 제자리에 있는 조각의 대각합만 더한다. 이 항목의 (3)이 이 셈이다. Proposition 17.2 의 (4)(p.80)는 dim V = |G/H| dim W 를 진술하고 증명은 조각마다의 기저를 이어 붙인다. 이 항목의 (2)의 차원 등식은 같은 셈을 아무 내부 직합에 쓴 것이다. 예시 '자리를 옮기는 사상의 대각합' 의 결론, 곧 치환이 좌표를 옮기는 사상의 대각합이 고정점의 개수라는 것은 출처 Exercise 11.21 의 힌트(p.52)의 'the trace of a permutation matrix is the number of fixed points' 와 Exercise 12.14 의 (2)(p.61)와 같은 내용이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$F$는 [[field|체]]이고 $V$는 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이다. 부분공간과 그 연산은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, 차원 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 선형사상과 $L(V, V)$, 합성, $i_V$, 영사상 $o$, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]과 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 부분공간의 열의 내부 직합은 $V$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $F$-가군으로 보아 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 뜻으로 말하고, 직합 $\bigoplus$와 그 원소의 성분은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. 유한집합 위의 합 $\sum_{i \in I}$와 나열은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**부분공간의 족.** $I$가 [[finite-set|유한집합]]이고 $I$의 원소 $i$마다 $V$의 부분공간 $V_i$가 정해져 있을 때(곧 $i$에서의 값이 $V_i$인 함수가 있을 때), 이것을 $I$를 첨수로 하는 $V$의 **부분공간의 족**이라 하고 "부분공간의 족 $V_i$ ($i \in I$)"라 부른다. $k = |I|$로 둔다.

다음이 성립한다.

1. (족의 내부 직합) 다음 세 조건은 서로 같다.
   - (i) 모든 $v \in V$에 대하여, 모든 $i \in I$에서 $u(i) \in V_i$이고 $\sum_{i \in I} u(i) = v$인 함수 $u : I \to V$가 정확히 하나 있다.
   - (ii) 어떤 나열 $h : \{1, \dots, k\} \to I$에 대하여 $V$는 부분공간의 열 $V_{h(1)}, \dots, V_{h(k)}$의 내부 직합이다.
   - (iii) 모든 나열 $h : \{1, \dots, k\} \to I$에 대하여 $V$는 부분공간의 열 $V_{h(1)}, \dots, V_{h(k)}$의 내부 직합이다.

   이 셋이 성립할 때 $V$는 부분공간의 족 $V_i$ ($i \in I$)의 **내부 직합**이라 하고, (i)의 $u(i)$를 $v$의 **$V_i$-성분**이라 한다.
2. (성분 사상과 차원) $V$가 부분공간의 족 $V_i$ ($i \in I$)의 내부 직합이라 하자. $i \in I$마다 $v \in V$를 그 $V_i$-성분으로 보내는 함수를 $P_i : V \to V$로 쓴다.
   - (i) $P_i$는 선형이고 $P_i \circ P_i = P_i$, $\operatorname{Ran} P_i = V_i$이다. 모든 $v \in V_i$에서 $P_i v = v$이고, $j \in I$, $j \ne i$이며 $v \in V_j$이면 $P_i v = 0_V$이다.
   - (ii) 모든 $v \in V$에서 $v = \sum_{i \in I} P_i v$이다. 곧 $i_V = \sum_{i \in I} P_i$이다.
   - (iii) $\dim_F V = \sum_{i \in I} \dim_F V_i$이다. 오른쪽은 정수의 합이다. 특히 $I = \emptyset$이면 $V = \{0_V\}$이다.
3. (조각을 옮기는 사상의 대각합) $V$가 부분공간의 족 $V_i$ ($i \in I$)의 내부 직합이고, $\pi : I \to I$가 함수이며, $T \in L(V, V)$가 모든 $i \in I$와 모든 $v \in V_i$에서 $Tv \in V_{\pi(i)}$를 만족한다고 하자. $I_\pi = \{i \in I : \pi(i) = i\}$로 두면, $i \in I_\pi$일 때 $V_i$는 $T$-불변이고
   $$
   \operatorname{tr} T = \sum_{i \in I_\pi} \operatorname{tr}(T|_{V_i})
   $$
   이다. $I_\pi = \emptyset$이면 $\operatorname{tr} T = 0$이다. $\pi$가 전단사일 필요는 없다.
:::

:::english
Let $F$ be a field and $V$ a finite-dimensional vector space over $F$. Subspaces, $\dim_F$, linear maps, $L(V, V)$, composition, $i_V$, the zero map $o$, $\operatorname{Ker}$, $\operatorname{Ran}$, $T$-invariant subspaces and restrictions $T|_E$, the trace $\operatorname{tr}$, internal direct sums of sequences of subspaces (viewing $V$ as an $F$-module), direct sums and their components, sums $\sum_{i \in I}$ over finite sets and listings are those of the corresponding entries.

**Families of subspaces.** If $I$ is a finite set and for each $i \in I$ a subspace $V_i$ of $V$ is given (that is, there is a function whose value at $i$ is $V_i$), we call this a **family of subspaces** of $V$ indexed by $I$ and write "the family of subspaces $V_i$ ($i \in I$)". Put $k = |I|$.

The following hold.

1. (Internal direct sum of a family) The following three conditions are equivalent.
   - (i) For every $v \in V$ there is exactly one function $u : I \to V$ with $u(i) \in V_i$ for all $i \in I$ and $\sum_{i \in I} u(i) = v$.
   - (ii) For some listing $h : \{1, \dots, k\} \to I$, $V$ is the internal direct sum of the sequence of subspaces $V_{h(1)}, \dots, V_{h(k)}$.
   - (iii) For every listing $h : \{1, \dots, k\} \to I$, $V$ is the internal direct sum of the sequence of subspaces $V_{h(1)}, \dots, V_{h(k)}$.

   When they hold, $V$ is called the **internal direct sum** of the family of subspaces $V_i$ ($i \in I$), and $u(i)$ in (i) is called the **$V_i$-component** of $v$.
2. (Component maps and dimension) Let $V$ be the internal direct sum of the family $V_i$ ($i \in I$). For each $i \in I$ let $P_i : V \to V$ send $v$ to its $V_i$-component.
   - (i) $P_i$ is linear, $P_i \circ P_i = P_i$, and $\operatorname{Ran} P_i = V_i$. $P_i v = v$ for all $v \in V_i$, and $P_i v = 0_V$ if $j \in I$, $j \ne i$ and $v \in V_j$.
   - (ii) $v = \sum_{i \in I} P_i v$ for all $v \in V$; that is, $i_V = \sum_{i \in I} P_i$.
   - (iii) $\dim_F V = \sum_{i \in I} \dim_F V_i$, a sum of integers. In particular, if $I = \emptyset$ then $V = \{0_V\}$.
3. (Trace of a map that moves blocks) Let $V$ be the internal direct sum of the family $V_i$ ($i \in I$), let $\pi : I \to I$ be a function, and let $T \in L(V, V)$ satisfy $Tv \in V_{\pi(i)}$ for all $i \in I$ and $v \in V_i$. Put $I_\pi = \{i \in I : \pi(i) = i\}$. Then $V_i$ is $T$-invariant for $i \in I_\pi$, and
   $$
   \operatorname{tr} T = \sum_{i \in I_\pi} \operatorname{tr}(T|_{V_i}).
   $$
   If $I_\pi = \emptyset$ then $\operatorname{tr} T = 0$. The function $\pi$ need not be bijective.
:::

## 직관

$V$를 조각 $V_i$로 나누고 각 조각의 기저를 이어 붙여 $T$의 행렬을 쓰면, $T$가 $V_i$를 $V_{\pi(i)}$ 안으로 보내므로 $V_i$에 해당하는 열들은 $V_{\pi(i)}$에 해당하는 행들에만 $0$이 아닌 성분을 가집니다. 대각합은 대각선 위의 성분만 더하므로, 열과 행이 같은 조각에 속하는 블록, 곧 $\pi(i) = i$인 조각의 블록만 대각합에 들어갑니다. 다른 곳으로 옮겨지는 조각은 대각선에 아무것도 남기지 않습니다.

증명은 행렬을 쓰지 않습니다. 성분 사상 $P_i$로 $T = \sum_i T \circ P_i$로 나누면, $T \circ P_i$의 대각합은 $P_i \circ T \circ P_i$의 대각합과 같고, 이 사상은 $\pi(i) \ne i$이면 $V_i$를 다른 조각으로 보낸 뒤 다시 $V_i$-성분만 남기므로 $0$입니다.

(1)은 첨수가 $\{1, \dots, k\}$가 아닌 아무 유한집합일 때의 내부 직합을 정하는 것입니다. 첨수를 늘어놓는 순서는 내부 직합인지 아닌지와 상관이 없습니다.

## 증명

:::idea
(1)은 유한집합 위의 합이 나열에 대한 합이라는 정의로 첨수를 옮기는 것입니다. (2)는 성분이 하나뿐이라는 것에서 나옵니다. (3)은 $\operatorname{tr} T = \sum_i \operatorname{tr}(T \circ P_i)$로 나누고, 대각합의 $\operatorname{tr}(S \circ R) = \operatorname{tr}(R \circ S)$로 $\operatorname{tr}(T \circ P_i) = \operatorname{tr}(P_i \circ T \circ P_i)$로 바꾼 뒤, 이 사상을 $\pi(i) \ne i$이면 영사상으로, $\pi(i) = i$이면 $V_i$와 $\operatorname{Ker} P_i$로 나누어 계산합니다.
:::

:::proof
아래에서 그냥 "합의 ($m$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($m$)을, "대각합의 ($m$)"은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 ($m$)을, "내부 직합의 ($m$)"은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 ($m$)을 가리킨다. $V$의 부분공간은 유한차원인 $V$의 부분공간이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 유한차원이다. 나열 $h : \{1, \dots, k\} \to I$에 대하여 직합 $\bigoplus_{m=1}^{k} V_{h(m)}$의 원소는 모든 $m$에서 $m$번째 성분 $y_m$이 $V_{h(m)}$에 속하는 열이다. 합의 정의에 의해, 함수 $u : I \to V$의 합은 $\sum_{i \in I} u(i) = \sum_{m=1}^{k} u(h(m))$이다.

**1의 증명.** (i)에서 (iii): $h$가 나열이라 하자. 내부 직합의 (2)의 (i)을 확인한다. $v \in V$이고 $u$가 (i)의 함수이면, $m$번째 항이 $u(h(m))$인 열 $y$는 $\bigoplus_{m=1}^{k} V_{h(m)}$의 원소이고 $\sum_{m=1}^{k} y_m = \sum_{i \in I} u(i) = v$이다. 거꾸로 $y'$이 $\bigoplus_{m=1}^{k} V_{h(m)}$의 원소이고 $\sum_{m=1}^{k} y'_m = v$라 하자. $h$는 전단사이므로 [[inverse-function|역함수]] $h^{-1} : I \to \{1, \dots, k\}$가 있고, $u'(i) = y'_{h^{-1}(i)}$로 둔 함수 $u' : I \to V$는 모든 $i$에서 $u'(i) \in V_{h(h^{-1}(i))} = V_i$이며 $\sum_{i \in I} u'(i) = \sum_{m=1}^{k} u'(h(m)) = \sum_{m=1}^{k} y'_m = v$이다. (i)의 유일성에 의해 $u' = u$이므로 모든 $m$에서 $y'_m = u'(h(m)) = u(h(m)) = y_m$이다. 따라서 $V$는 $V_{h(1)}, \dots, V_{h(k)}$의 내부 직합이다.

(iii)에서 (ii): $I$는 원소를 $k$개 갖는 유한집합이므로 [[finite-set|유한집합]]의 정의에 의해 나열 $h : \{1, \dots, k\} \to I$가 있고, (iii)을 그 $h$에 쓴다.

(ii)에서 (i): $h$가 (ii)의 나열이고 $v \in V$라 하자. 내부 직합의 (2)의 (i)에 의해 $\sum_{m=1}^{k} y_m = v$인 $y \in \bigoplus_{m=1}^{k} V_{h(m)}$가 정확히 하나 있다. $u(i) = y_{h^{-1}(i)}$로 두면 위와 같이 모든 $i$에서 $u(i) \in V_i$이고 $\sum_{i \in I} u(i) = v$이다. $u'$도 그런 함수이면, $m$번째 항이 $u'(h(m))$인 열 $y'$은 $\bigoplus_{m=1}^{k} V_{h(m)}$의 원소이고 $\sum_{m=1}^{k} y'_m = \sum_{i \in I} u'(i) = v$이므로 $y' = y$이다. 따라서 모든 $m$에서 $u'(h(m)) = y_m = u(h(m))$이고, $h$가 전사이므로 $u' = u$이다.

**2의 증명.** (i) $v, v' \in V$의 성분을 주는 (1)의 (i)의 함수를 $u$, $u'$이라 하고 $\alpha \in F$라 하자. 모든 $i$에서 $u(i) + u'(i)$와 $\alpha u(i)$는 부분공간 $V_i$에 속하고, 합의 (4)의 (i)과 (6)의 (ii)에 의해 $\sum_{i \in I} (u(i) + u'(i)) = v + v'$, $\sum_{i \in I} \alpha u(i) = \alpha v$이다. (1)의 (i)의 유일성에 의해 $v + v'$의 $V_i$-성분은 $u(i) + u'(i)$이고 $\alpha v$의 $V_i$-성분은 $\alpha u(i)$이다. 따라서 $P_i(v + v') = P_i v + P_i v'$, $P_i(\alpha v) = \alpha P_i v$이다.

$j \in I$이고 $v \in V_j$이면, $j$에서 값이 $v$이고 다른 곳에서 값이 $0_V$인 함수 $u : I \to V$는 모든 $i$에서 $u(i) \in V_i$이고, 합의 (4)의 (iv)에 의해 $\sum_{i \in I} u(i) = v$이다. 따라서 $P_j v = v$이고, $i \ne j$이면 $P_i v = 0_V$이다. 정의에 의해 모든 $v$에서 $P_i v \in V_i$이므로 $\operatorname{Ran} P_i \subseteq V_i$이고 $P_i(P_i v) = P_i v$이다. 모든 $v \in V_i$에서 $v = P_i v \in \operatorname{Ran} P_i$이므로 $\operatorname{Ran} P_i = V_i$이다.

(ii) $P_i v$는 $v$의 $V_i$-성분이므로 (1)의 (i)에 의해 $\sum_{i \in I} P_i v = v$이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 연산으로 $\sum_{i \in I} P_i \in L(V, V)$이고, 합의 (6)의 (iii)에 의해 그 $v$에서의 값은 $\sum_{i \in I} P_i v = v$이다. 따라서 $\sum_{i \in I} P_i = i_V$이다.

(iii) (1)에 의해 나열 $h$가 있고 $V$는 $V_{h(1)}, \dots, V_{h(k)}$의 내부 직합이다. 모든 부분공간은 $i_V$-불변이므로 대각합의 (5)의 (ii)를 $T = i_V$에 쓰면 $\dim_F V = \sum_{m=1}^{k} \dim_F V_{h(m)}$이고, 합의 정의에 의해 이것은 $\sum_{i \in I} \dim_F V_i$이다. $I = \emptyset$이면 모든 $v \in V$가 합의 (1)의 (ii)에 의해 빈 합 $0_V$이므로 $V = \{0_V\}$이다.

**3의 증명.** $i \in I_\pi$이면 모든 $v \in V_i$에서 $Tv \in V_{\pi(i)} = V_i$이므로 $V_i$는 $T$-불변이다.

(2)의 (ii)와 합의 (6)의 (iii)에 의해 $T = T \circ i_V = T \circ \sum_{i \in I} P_i = \sum_{i \in I} T \circ P_i$이고, 대각합의 (3)의 (i)에 의해
$$
\operatorname{tr} T = \sum_{i \in I} \operatorname{tr}(T \circ P_i)
$$
이다. $i \in I$를 고정하고 $R_i = P_i \circ T \circ P_i$로 둔다. (2)의 (i)의 $P_i \circ P_i = P_i$와 대각합의 (3)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{tr}(T \circ P_i) &= \operatorname{tr}((T \circ P_i) \circ P_i) \\
&= \operatorname{tr}(P_i \circ (T \circ P_i)) \\
&= \operatorname{tr} R_i
\end{aligned}
$$
이다.

$\pi(i) \ne i$인 경우: $v \in V$이면 $P_i v \in V_i$이므로 $T P_i v \in V_{\pi(i)}$이고, (2)의 (i)에 의해 $R_i v = P_i(T P_i v) = 0_V$이다. 따라서 $R_i = o$이고 대각합의 (3)의 (iii)에 의해 $\operatorname{tr} R_i = 0$이다.

$\pi(i) = i$인 경우: $K = \operatorname{Ker} P_i$로 둔다. $P_i \circ P_i = P_i$이므로 대각합의 (6)의 (i)에 의해 $K + \operatorname{Ran} P_i = V$이고 $K \cap \operatorname{Ran} P_i = \{0_V\}$이며, (2)의 (i)에 의해 $\operatorname{Ran} P_i = V_i$이다. $v \in V_i$이면 $P_i v = v$이고 $Tv \in V_i$이므로 $R_i v = P_i(Tv) = Tv \in V_i$이다. 곧 $V_i$는 $R_i$-불변이고 $R_i|_{V_i} = T|_{V_i}$이다. $v \in K$이면 $R_i v = P_i(T(0_V)) = 0_V \in K$이다. 곧 $K$는 $R_i$-불변이고 $R_i|_K$는 $K$의 영사상이다. 대각합의 (5)의 (i)과 (3)의 (iii)에 의해
$$
\begin{aligned}
\operatorname{tr} R_i &= \operatorname{tr}(R_i|_{V_i}) + \operatorname{tr}(R_i|_{K}) \\
&= \operatorname{tr}(T|_{V_i}) + 0
\end{aligned}
$$
이다.

따라서 $i$에서의 값이 $\operatorname{tr}(T \circ P_i)$인 함수 $I \to F$는 $I - I_\pi$에서 $0$이고 $I_\pi$에서 $\operatorname{tr}(T|_{V_i})$이므로, 합의 (7)의 (iii)에 의해 $\operatorname{tr} T = \sum_{i \in I_\pi} \operatorname{tr}(T|_{V_i})$이다. $I_\pi = \emptyset$이면 합의 (1)의 (ii)에 의해 이 합은 $0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[자리를 옮기는 사상의 대각합]
$X$가 유한집합이고 $\sigma \in S_X$일 때 $F^X$의 각 $x \in X$에 대한 직선 $V_x = \operatorname{span}_F(e_x)$를 생각합니다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (3)과 (4)에 의해 $f = \sum_{x \in X} f(x)e_x$이고 이렇게 쓰는 방법은 하나뿐이므로 $F^X$는 족 $V_x$ ($x \in X$)의 내부 직합입니다. [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (7)의 $L_\sigma$는 $e_x$를 $e_{\sigma(x)}$로 보내므로 $V_x$를 $V_{\sigma(x)}$로 보냅니다. $\sigma(x) = x$이면 $L_\sigma|_{V_x}$는 $V_x$의 항등사상이고 대각합이 $1$이므로, (3)은 $\operatorname{tr} L_\sigma$가 고정점의 개수에 $1$을 곱한 것이라고 말합니다. 그 항목의 (7)의 (iii)과 같은 값입니다.
:::

:::example[두 축을 맞바꾸는 사상과 세 조각]
$V = F^2$, $V_1 = \operatorname{span}_F(e_1)$, $V_2 = \operatorname{span}_F(e_2)$이고 $T(x, y) = (y, x)$이면 $T$는 $V_1$을 $V_2$로, $V_2$를 $V_1$로 보내고 $\pi$는 $1$과 $2$를 맞바꿉니다. $I_\pi = \emptyset$이므로 (3)은 $\operatorname{tr} T = 0$을 주고, 실제로 행렬 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$의 대각합은 $0$입니다.

$V = F^3$을 세 좌표축 $V_1$, $V_2$, $V_3$으로 나누고 $Te_1 = 2e_1$, $Te_2 = e_3$, $Te_3 = e_2$인 $T$를 보면 $\pi(1) = 1$, $\pi(2) = 3$, $\pi(3) = 2$입니다. $I_\pi = \{1\}$이고 $T|_{V_1}$은 $2$를 곱하는 사상이므로 $\operatorname{tr} T = 2$이며, 이것은 행렬의 대각성분 $2$, $0$, $0$의 합과 같습니다.
:::

:::example[전단사가 아닌 π]
$V = F^2$를 $V_1 = \operatorname{span}_F(e_1)$, $V_2 = \operatorname{span}_F(e_2)$로 나누고 $T(x, y) = (ax + by, 0)$이라 하면 $T$는 두 조각을 모두 $V_1$ 안으로 보내므로 $\pi(1) = \pi(2) = 1$로 둘 수 있습니다. $I_\pi = \{1\}$이고 $T|_{V_1}$은 $a$를 곱하는 사상이므로 (3)은 $\operatorname{tr} T = a$를 줍니다. 행렬 $\begin{pmatrix} a & b \\ 0 & 0 \end{pmatrix}$의 대각합도 $a$입니다.
:::

:::counterexample[조각이 겹치는 경우의 예]
(3)에서 $V$가 족의 내부 직합이라는 가정은 빼면 안 됩니다. $V = F^2$, $I = \{1, 2, 3\}$, $V_1 = V_2 = \operatorname{span}_F(e_1)$, $V_3 = \operatorname{span}_F(e_2)$라 하면 세 조각의 합은 $V$이지만 $e_1 = e_1 + 0 + 0 = 0 + e_1 + 0$처럼 성분이 두 가지로 쓰여 (1)의 (i)이 성립하지 않습니다. $T = i_V$, $\pi$를 항등함수로 두면 오른쪽은 $1 + 1 + 1 = 3$인데 $\operatorname{tr} i_V = 2$입니다. 겹친 조각 $\operatorname{span}_F(e_1)$의 대각합이 두 번 세어졌습니다.
:::

## 확인 질문

:::check[$I$에 원소가 하나뿐이면 (3)은 무엇을 말하는가?]
$I = \{a\}$이면 (1)의 (i)에서 $V_a = V$이고, $\pi(a) = a$일 수밖에 없으므로 $I_\pi = \{a\}$입니다. (3)은 $\operatorname{tr} T = \operatorname{tr}(T|_V) = \operatorname{tr} T$가 되어 새 내용이 없습니다.
:::

:::check[$T = o$이면 (3)의 양쪽은 어떻게 맞는가?]
영사상은 모든 조각을 어느 조각 안으로도 보내므로 $\pi$를 아무 함수로 잡아도 가정이 성립합니다. 고정되는 $i$마다 $o|_{V_i}$는 $V_i$의 영사상이라 대각합이 $0$이고, 그래서 어떤 $\pi$를 잡든 오른쪽은 $0 = \operatorname{tr} o$입니다.
:::

---
title: 딘킨 퀴버의 직기약 표현은 단순표현으로 내려간다
title_en: Indecomposable Representations of Dynkin Quivers Descend to Simple Ones
aliases: [딘킨 퀴버의 직기약 표현과 반사, 싱크를 따라 단순표현까지, 가브리엘 정리의 보조정리, reduction to simple representations, preprojective representations of Dynkin quivers]
kind: lemma
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 딘킨 퀴버의 직기약 표현에 싱크에서의 반사 함자를 정해진 차례로 되풀이하면 유한 번 만에 단순표현이 되고 그다음에 사라진다. 몇 번 만에 어느 단순표현이 되는지는 차원벡터만으로 정해지므로, 차원벡터가 같은 두 직기약 표현은 동형이다.
requires:
  - field
  - tits-form-of-dynkin-quivers
  - representation-of-a-quiver
  - reflections-on-dimension-vectors
  - indecomposable-module
  - sinks-sources-and-admissible-orderings
  - reflection-functor
  - coxeter-transformation-of-a-dynkin-quiver
  - coxeter-functors
  - reflection-functors-and-indecomposables
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "5.1절, Theorem 5.1.1 의 증명과 Remark 5.1.2, p.17; 4.4절, Lemma 4.4.4, p.16; 3.5절, Proposition 3.5.2, p.12"
    checked: original
    note: "출처는 단순표현에 이르는 것을 가브리엘 정리(Theorem 5.1.1)의 증명 앞부분에서 보인다. 허용 순서의 반사를 되풀이해 차원벡터가 처음으로 양이 아니게 되는 가장 짧은 식을 잡고, 그 직전의 표현이 단순표현이라는 것과 되짚은 식을 얻는다. (1)–(3)이 이것이다. Remark 5.1.2 는 이 증명에서 모든 직기약 표현이 preprojective 이면서 preinjective 라는 것이 나온다고 적는다. (4)의 걸음 수의 한계는 콕세터 변환의 유한한 위수로 적은 것이다. Proposition 3.5.2 는 preprojective 이거나 preinjective 인 직기약 표현이 차원벡터로 정해진다는 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Theorem 5.34 와 Corollary 5.36, p.95; 체의 약속은 1.2절, p.7"
    checked: original
    note: "Theorem 5.34 는 싱크를 따라 반사한 차원벡터가 언젠가 단순근이 된다는 것이고, Corollary 5.36 은 차원벡터가 같은 직기약 표현이 동형이라는 것이다. 출처는 1.2절에서 따로 말하지 않으면 체가 대수적으로 닫혀 있다고 정해 두었고, 이 항목은 아무 체에서나 같은 논법을 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 [[tits-form-of-dynkin-quivers|딘킨 퀴버]]이며 $n = |Q_0|$이다. 표현, 차원벡터, $\mathsf{S}_i$, $\mathbb{Z}^{Q_0}$, $x \ge 0$, $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 꼭짓점의 반사 $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. 표현은 모두 $F$ 위의 유한차원 표현이다.

딘킨 퀴버는 비순환 퀴버이므로 [[sinks-sources-and-admissible-orderings|허용 순서]]가 있다. 허용 순서 $i_1, \dots, i_n$을 하나 정하고, 이것을 되풀이한 열을 $j_1, j_2, \dots$라 하자. 곧 $k \ge 0$, $1 \le r \le n$이면 $j_{kn+r} = i_r$이다. $Q^{[t]}$는 $j_1, \dots, j_t$에서 차례로 뒤집은 퀴버이다. $Q$의 표현 $V$에 대하여 $V^{[0]} = V$, $V^{[t]} = \mathcal{R}_{j_t}^+V^{[t-1]}$로, $x \in \mathbb{Z}^{Q_0}$에 대하여 $x^{[0]} = x$, $x^{[t]} = s_{j_t}(x^{[t-1]})$로 둔다. $\mathcal{R}_i^+$, $\mathcal{R}_i^-$는 [[reflection-functor|반사 함자]]이다.

$V$가 $Q$의 직기약 표현이고 $x = \underline{\dim}\,V$이면 다음이 성립한다.

1. (내려간다)
   - (i) $x^{[t]} \ge 0$이 아닌 정수 $t \ge 1$이 있다. 이제부터 $t$는 그 가운데 가장 작은 것이다. $t$와 $j_t$는 $x$와 허용 순서만으로 정해진다.
   - (ii) $0 \le u \le t - 1$이면 $V^{[u]}$는 $Q^{[u]}$의 직기약 표현이고 $\underline{\dim}\,V^{[u]} = x^{[u]}$이다. $u \ge t$이면 $V^{[u]} = 0$이다.
   - (iii) $V^{[t-1]} \cong \mathsf{S}_{j_t}$이고 $x^{[t-1]} = e_{j_t}$이다.
2. (되짚기)
   $$
   \begin{aligned}
   V &\cong \mathcal{R}_{j_1}^-\mathcal{R}_{j_2}^- \cdots \mathcal{R}_{j_{t-1}}^-\,\mathsf{S}_{j_t}, \\
   x &= s_{j_1}\bigl(s_{j_2}(\cdots s_{j_{t-1}}(e_{j_t}) \cdots)\bigr)
   \end{aligned}
   $$
   이다. 여기서 $\mathsf{S}_{j_t}$는 $Q^{[t-1]}$의 표현이고, $t = 1$이면 오른쪽은 $\mathsf{S}_{j_1}$과 $e_{j_1}$이다.
3. (차원벡터가 정한다) $V'$도 $Q$의 직기약 표현이고 $\underline{\dim}\,V' = \underline{\dim}\,V$이면 $V' \cong V$이다.
4. (걸음 수의 한계) $c = s_{i_n} \circ \cdots \circ s_{i_1}$은 이 순서가 정하는 [[coxeter-transformation-of-a-dynkin-quiver|콕세터 변환]]이고, $h \ge 1$은 $c^h$가 항등함수인 정수라 하자. 이런 $h$는 있고 $h \ge 2$이며, (1)의 $t$는 $t \le (h - 1)n$이다. 직기약이 아니어도 되는 $Q$의 모든 표현 $W$에 [[coxeter-functors|콕세터 함자]] $\mathcal{C}^+ = \mathcal{R}_{i_n}^+ \cdots \mathcal{R}_{i_1}^+$를 $h - 1$번 쓰면 영표현이다.
:::

:::english
Let $F$ be a field, let $Q$ be a Dynkin quiver and let $n = |Q_0|$. All representations are finite-dimensional representations over $F$.

A Dynkin quiver is acyclic, so it has an admissible ordering. Fix an admissible ordering $i_1, \dots, i_n$ and let $j_1, j_2, \dots$ be the sequence obtained by repeating it, so $j_{kn+r} = i_r$ for $k \ge 0$ and $1 \le r \le n$. Let $Q^{[t]}$ be the quiver obtained by reversing successively at $j_1, \dots, j_t$. For a representation $V$ of $Q$ put $V^{[0]} = V$ and $V^{[t]} = \mathcal{R}_{j_t}^+V^{[t-1]}$, and for $x \in \mathbb{Z}^{Q_0}$ put $x^{[0]} = x$ and $x^{[t]} = s_{j_t}(x^{[t-1]})$. Here $\mathcal{R}_i^+$ and $\mathcal{R}_i^-$ are the reflection functors.

Let $V$ be an indecomposable representation of $Q$ and let $x = \underline{\dim}\,V$. Then the following hold.

1. (Descent)
   - (i) There is an integer $t \ge 1$ for which $x^{[t]} \ge 0$ fails. From now on $t$ denotes the smallest one. Both $t$ and $j_t$ are determined by $x$ and the admissible ordering.
   - (ii) If $0 \le u \le t - 1$, then $V^{[u]}$ is an indecomposable representation of $Q^{[u]}$ and $\underline{\dim}\,V^{[u]} = x^{[u]}$. If $u \ge t$, then $V^{[u]} = 0$.
   - (iii) $V^{[t-1]} \cong \mathsf{S}_{j_t}$ and $x^{[t-1]} = e_{j_t}$.
2. (Going back)
   $$
   \begin{aligned}
   V &\cong \mathcal{R}_{j_1}^-\mathcal{R}_{j_2}^- \cdots \mathcal{R}_{j_{t-1}}^-\,\mathsf{S}_{j_t}, \\
   x &= s_{j_1}\bigl(s_{j_2}(\cdots s_{j_{t-1}}(e_{j_t}) \cdots)\bigr).
   \end{aligned}
   $$
   Here $\mathsf{S}_{j_t}$ is a representation of $Q^{[t-1]}$, and for $t = 1$ the right-hand sides are $\mathsf{S}_{j_1}$ and $e_{j_1}$.
3. (Determined by the dimension vector) If $V'$ is also an indecomposable representation of $Q$ and $\underline{\dim}\,V' = \underline{\dim}\,V$, then $V' \cong V$.
4. (Bound on the number of steps) Let $c = s_{i_n} \circ \cdots \circ s_{i_1}$ be the Coxeter transformation given by this ordering and let $h \ge 1$ be an integer such that $c^h$ is the identity. Such an $h$ exists, $h \ge 2$, and the $t$ of (1) satisfies $t \le (h - 1)n$. Applying the Coxeter functor $\mathcal{C}^+ = \mathcal{R}_{i_n}^+ \cdots \mathcal{R}_{i_1}^+$ to any representation $W$ of $Q$, indecomposable or not, $h - 1$ times gives the zero representation.
:::

## 직관

[[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]에서 싱크를 따라 반사하다가 차원벡터에 음수가 나오면 바로 앞이 단순표현이라는 것을 보았습니다. 남은 물음은 음수가 정말 나오는가였습니다. 딘킨 퀴버에서는 [[coxeter-transformation-of-a-dynkin-quiver|콕세터 변환]]의 산술이 그렇다고 답합니다. $0$이 아닌 양의 벡터는 반사를 되풀이하면 반드시 양의 세계를 벗어납니다.

지하로 내려가는 계단을 떠올려 봅시다. 직기약 표현마다 지금 몇 층에 있는지는 다르지만, 바닥에는 단순표현이 있고 한 계단 더 내려가면 아무것도 없습니다. 몇 계단을 내려가 어느 바닥에 닿는지는 차원벡터만 보고 계산할 수 있습니다. 내려간 길을 거꾸로 올라오면 처음의 표현이 나오므로, 출발할 때의 차원벡터가 같으면 표현도 같습니다. 계단의 수에는 퀴버만으로 정해지는 한계가 있습니다.

## 증명

:::idea
차원벡터가 언젠가 음수를 갖는다는 것은 콕세터 변환의 정리이고, 그 순간에 일어나는 일은 반사 함자의 되풀이에 관한 정리이다. 둘을 같은 싱크의 열에 쓴다.
:::

:::hint
$j_1, j_2, \dots$의 앞부분은 모두 싱크의 열이다. 두 정리의 $x^{[t]}$가 같은 것인지 확인하여라.
:::

:::hint
(4)에서는 $x^{[kn]} = c^k(x)$임을 써서 한 바퀴 단위로 센다.
:::

:::proof
딘킨 퀴버와 티츠 형식의 양의 정부호성의 (1)에 의해 $Q$는 비순환 퀴버이므로 [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 (2)의 (ii)에 의해 허용 순서가 있다. 그 항목의 (3)의 (i)에 의해 모든 $T \ge 0$에서 $j_1, \dots, j_T$는 $Q$의 싱크의 열이다. 따라서 $V^{[t]}$는 $Q^{[t]}$의 표현으로 정해지고, 이 $V^{[t]}$와 $x^{[t]}$는 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 것이다. $x^{[t]}$는 또 [[coxeter-transformation-of-a-dynkin-quiver|퀴버의 콕세터 변환]]의 것이고 $x^{[kn]} = c^k(x)$이다.

**(1)의 증명.** $V$는 직기약 표현이므로 영표현이 아니고, 퀴버의 표현과 사상의 (4)의 (ii)에 의해 $x \ge 0$, $x \ne 0$이다. 콕세터 변환의 항목의 (4)의 (i)에 의해 $x^{[t]} \ge 0$이 아닌 $t \ge 1$이 있고 가장 작은 것이 있다. $x^{[0]}, x^{[1]}, \dots$는 $x$와 허용 순서만으로 정해지므로 $t$와 $j_t$도 그렇다. (i)이 증명되었다.

$t$의 최소성에 의해 $0 \le u \le t - 1$인 모든 $u$에서 $x^{[u]} \ge 0$이다. 반사 함자와 직기약 표현의 (3)의 (i)을 $T = t - 1$에 쓰면 $0 \le u \le t - 1$에서 $V^{[u]}$는 $Q^{[u]}$의 직기약 표현이고 차원벡터는 $x^{[u]}$이다. $u \ge t$이면 같은 (3)의 (ii)를 $T = u$에 써서 $V^{[u]} = 0$, $V^{[t-1]} \cong \mathsf{S}_{j_t}$, $x^{[t-1]} = e_{j_t}$를 얻는다. (ii)와 (iii)이 증명되었다.

**(2)의 증명.** 첫째 줄은 반사 함자와 직기약 표현의 (3)의 (ii)에 적힌 동형이다. 차원벡터의 반사의 (2)의 (i)에 의해 $s_{j_u}$의 역함수는 자신이므로 $1 \le u \le t - 1$에서 $x^{[u-1]} = s_{j_u}(x^{[u]})$이다. $x^{[t-1]} = e_{j_t}$에서 시작해 $u = t - 1, \dots, 1$에 차례로 쓰면 둘째 줄이다.

**(3)의 증명.** (1)에 의해 $x^{[t]} \ge 0$이 아닌 $t$가 있으므로 반사 함자와 직기약 표현의 (3)의 (iii)을 $T = t$에 쓰면 $V' \cong V$이다.

**(4)의 증명.** 콕세터 변환의 항목의 (2)에 의해 $c^h$가 항등함수인 $h \ge 1$이 있다. 그런 $h$를 아무것이나 잡자. 그 항목의 (3)을 $x$에 쓰면 $1 \le k \le h - 1$이고 $c^k(x) \ge 0$이 아닌 $k$가 있다. 따라서 $h \ge 2$이고, $x^{[kn]} = c^k(x)$이므로 $t \le kn \le (h - 1)n$이다. ($\mathsf{S}_{i_1}$은 $Q$의 직기약 표현이므로 (4)를 말할 $V$가 적어도 하나 있다.)

$V$에 $\mathcal{C}^+$를 $h - 1$번 쓴 것은 $V^{[(h-1)n]}$이다. $Q^{[n]} = Q$이고 $j_1, j_2, \dots$는 $n$마다 되풀이되기 때문이다. $(h - 1)n \ge t$이므로 (1)의 (ii)에 의해 이것은 영표현이다. $W$가 $Q$의 표현이면 직기약가군과 직기약 표현의 (3)의 (ii)에 의해 $W$는 직기약 표현 유한 개의 내부 직합이고 그 직합과 동형이다. 콕세터 함자의 (1)에 의해 $\mathcal{C}^+$는 유한 직합을 상들의 직합과 동형인 표현으로 보내고 동형인 표현을 동형인 표현으로 보낸다. 그러므로 $W$에 $h - 1$번 쓴 것은 영표현들의 직합과 동형이고, 영표현이다.
:::

## 예시와 반례

:::example[두 바퀴째에 바닥에 닿는 표현]
$1, 2, 3 \to 4$에서 $V_1 = V_3 = V_4 = F$, $V_2 = \{0\}$이고 $1 \to 4$와 $3 \to 4$의 사상이 항등함수라 합시다. $V$의 자기준동형은 상수배뿐이므로 $V$는 직기약 표현입니다. 이 퀴버는 $\mathrm{D}_4$형입니다. 허용 순서 $4, 1, 2, 3$을 되풀이하면 차원벡터 $(x_1, x_2, x_3, x_4)$는 다음과 같이 움직입니다.

| $u$ | $j_u$ | $x^{[u]}$ |
|---|---|---|
| $0$ | | $(1, 0, 1, 1)$ |
| $1$ | $4$ | $(1, 0, 1, 1)$ |
| $2$ | $1$ | $(0, 0, 1, 1)$ |
| $3$ | $2$ | $(0, 1, 1, 1)$ |
| $4$ | $3$ | $(0, 1, 0, 1)$ |
| $5$ | $4$ | $(0, 1, 0, 0)$ |
| $6$ | $1$ | $(0, 1, 0, 0)$ |
| $7$ | $2$ | $(0, -1, 0, 0)$ |

$t = 7$이고 $V^{[6]} \cong \mathsf{S}_2$입니다. 첫 바퀴에서는 끝나지 않고 둘째 바퀴의 셋째 걸음에서 사라집니다.
:::

:::example[꼭짓점이 하나뿐인 퀴버]
$\mathrm{A}_1$형 퀴버에는 화살표가 없고 표현은 벡터공간 하나입니다. 직기약 표현은 $1$차원 공간이고, $x = e_1$, $s_1(e_1) = -e_1$이므로 $t = 1$입니다. $c = s_1$이고 $c^2$이 항등함수이므로 $h = 2$로 잡을 수 있으며, (4)의 한계 $(h - 1)n = 1$이 그대로 $t$입니다.
:::

:::counterexample[크로네커 퀴버에서는 바닥에 닿지 않는 표현]
$a, b : 1 \to 2$에서 $V_1 = V_2 = F$이고 두 사상이 항등함수인 표현은 자기준동형이 상수배뿐이라 직기약 표현입니다. 차원벡터 $(1, 1)$은 두 꼭짓점의 반사에서 모두 움직이지 않으므로 $x^{[t]} \ge 0$이 아닌 $t$가 없습니다. $V$가 직기약 표현이어도 $Q$가 딘킨 퀴버가 아니면 (1)은 성립하지 않을 수 있습니다. 크로네커 퀴버에도 바닥에 닿는 표현은 있습니다. $\mathsf{S}_2$가 그렇습니다.
:::

## 확인 질문

:::check[허용 순서를 다르게 잡으면 걸음 수 $t$도 달라질 수 있을까요?]
달라질 수 있습니다. $1 \to 3 \leftarrow 2$에서 $V = \mathsf{S}_1$을 봅시다. 허용 순서 $3, 1, 2$에서는 $(1, 0, 0)$이 $(1, 0, 1)$, $(0, 0, 1)$, $(0, 1, 1)$, $(0, 1, 0)$, $(0, 1, 0)$을 거쳐 $(0, -1, 0)$이 되므로 $t = 6$입니다. $3, 2, 1$에서는 $(1, 0, 1)$, $(1, 1, 1)$, $(0, 1, 1)$, $(0, 1, 0)$ 다음에 $(0, -1, 0)$이 되므로 $t = 5$입니다. $t$는 허용 순서까지 정해야 정해지는 수입니다.
:::

:::check[직기약이 아닌 표현의 차원벡터도 (1)의 (iii)처럼 단위벡터를 거쳐 갈까요?]
그렇지 않을 수 있습니다. $1 \to 2$에서 $V = \mathsf{S}_1^2$이면 $x = (2, 0)$이고 허용 순서 $2, 1$을 따라 $(2, 2)$, $(0, 2)$, $(0, -2)$가 됩니다. 음수가 나오기 직전의 벡터는 $(0, 2)$이고 단위벡터가 아닙니다. 다만 (4)의 둘째 부분은 이런 표현에도 성립하므로, 반사 함자를 되풀이하면 표현 자체는 사라집니다.
:::

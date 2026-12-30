---
title: 퀴버의 콕세터 변환
title_en: Coxeter Transformation of a Quiver
aliases: [콕세터 변환, 콕세터 원소, 반사의 합성, Coxeter transformation, Coxeter element]
kind: theorem
field: ring-theory
msc: ["16G20", "17B22"]
level: undergrad
summary: 퀴버의 꼭짓점을 한 번씩 늘어놓고 그 차례로 반사를 모두 합성한 것을 콕세터 변환이라 한다. 움직이지 않는 벡터는 모든 반사에 움직이지 않는 벡터뿐이다. 딘킨 퀴버에서는 몇 번 거듭하면 항등이 되고, 음이 아닌 벡터에 반사를 차례로 쓰면 반드시 음수 좌표가 나온다. 양근에서 시작하면 그 직전의 벡터는 단위벡터이다.
requires: [representation-of-a-quiver, tits-form-of-a-quiver, reflections-on-dimension-vectors, euclidean-graphs, tits-form-of-dynkin-quivers, positive-roots-as-vectors-with-tits-form-one, weyl-group-of-a-root-system, order-of-an-element, well-ordering-principle]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "4.4 The Coxeter transformation, p.15; Lemma 4.4.2–4.4.4 와 그 사이의 설명, p.16; Theorem 5.1.1 의 증명, p.17; 9.3 Kronecker quiver representations, p.31"
    checked: original
    note: "출처는 허용 순서로 늘어놓은 꼭짓점에 대해 콕세터 변환을 정의하고, 움직이지 않는 벡터가 형식의 근기의 원소라는 것, 딘킨 도형에서 어떤 거듭제곱이 항등이라는 것, 거듭 쓰면 양이 아닌 벡터가 나온다는 것을 보인다. 이 항목의 (1)–(3)이 그 내용이고, 꼭짓점의 차례에는 조건을 두지 않는다. 어떤 거듭제곱이 항등이라는 것을 출처는 근의 유한집합의 치환에서, 이 항목은 바일 군이 유한군이라는 것에서 얻는다. (4)의 (ii)는 Theorem 5.1.1 의 증명에서 반사를 되풀이하는 부분을 벡터만으로 적은 것이다. 출처는 c 가 허용 순서를 고르는 데 상관없다고 적는다(p.15). 확인 질문 '꼭짓점을 늘어놓는 차례를 바꾸면 콕세터 변환이 달라질까요?'는 허용 순서라는 조건을 두지 않고 묻는다. 반례 '크로네커 퀴버에서는 양의 벡터가 벗어나지 않을 수 있다'의 벡터 (0, 1), (2, 3), (4, 5) 는 9.3 에서 C^- 를 P(2) 에 거듭 쓴 표현의 차원벡터이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 5.32 와 Lemma 5.33, p.93–94; Corollary 5.37 의 증명, p.96"
    checked: original
    note: "출처의 콕세터 원소는 반사를 곱하는 차례가 이 항목과 거꾸로인 s_1 … s_n 이다. Lemma 5.33 은 딘킨 도형에서 음이 아닌 0 아닌 벡터에 이것을 거듭 쓰면 음수 좌표가 나온다는 것이고, 1 이 고윳값이 아니라는 것과 바일 군이 유한군이라는 것으로 증명한다. Corollary 5.37 의 증명은 양근에 반사를 차례로 써서 처음으로 음의 근이 되기 직전의 벡터가 단순근이라는 것을 쓴다. (4)의 (ii)와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관·확인 질문과 출처 메모의 부정확한 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$는 고리가 없는 퀴버이고 $n = |Q_0|$이다. $\mathbb{Z}^{Q_0}$, $x \ge 0$, $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, $(x, y)_Q$와 $q_Q$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 것, 꼭짓점의 반사 $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이다. 딘킨 퀴버는 [[tits-form-of-dynkin-quivers|딘킨 퀴버와 티츠 형식의 양의 정부호성]], 딘킨 퀴버의 양근은 [[positive-roots-as-vectors-with-tits-form-one|티츠 형식의 값이 1인 벡터와 양근]], 유클리드 그래프와 $\delta$ 벡터는 [[euclidean-graphs|유클리드 그래프와 δ 벡터]]의 것이다.

**콕세터 변환.** $Q$의 모든 꼭짓점을 한 번씩 늘어놓은 열 $i_1, \dots, i_n$에 대하여
$$
c = s_{i_n} \circ \cdots \circ s_{i_2} \circ s_{i_1} : \mathbb{Z}^{Q_0} \to \mathbb{Z}^{Q_0}
$$
을 이 열이 정하는 **콕세터 변환**(Coxeter transformation)이라 한다. $s_{i_1}$을 가장 먼저 쓴다. $k \ge 0$에 대하여 $c^k$는 $c$를 $k$번 합성한 것이고 $c^0$은 항등함수이다.

**되풀이한 열.** $j_1, j_2, j_3, \dots$는 $i_1, \dots, i_n$을 되풀이한 열이다. 곧 $k \ge 0$이고 $1 \le r \le n$이면 $j_{kn + r} = i_r$이다. $x \in \mathbb{Z}^{Q_0}$에 대하여 $x^{[0]} = x$로 두고, $t \ge 1$이면 $x^{[t]} = s_{j_t}(x^{[t-1]})$로 둔다. 따라서 $x^{[kn]} = c^k(x)$이다.

다음이 성립한다. $x, y \in \mathbb{Z}^{Q_0}$이다.

1. (움직이지 않는 벡터) $c$는 전단사이고 $c(x + y) = c(x) + c(y)$, $(c(x), c(y))_Q = (x, y)_Q$, $q_Q(c(x)) = q_Q(x)$이다. $c(x) = x$인 것은 정확히 모든 $i \in Q_0$에서 $(x, e_i)_Q = 0$일 때이다.
2. (딘킨 퀴버에서의 거듭제곱) $Q$가 딘킨 퀴버이면 $c^h$가 항등함수인 정수 $h \ge 1$이 있다. 또 $c(x) = x$이면 $x = 0$이다.
3. (양의 벡터는 벗어난다) $Q$가 딘킨 퀴버이고 $c^h$가 항등함수이며 $h \ge 1$이라 하자. $x \ge 0$이고 $x \ne 0$이면 $1 \le k \le h - 1$이고 $c^k(x) \ge 0$이 아닌 정수 $k$가 있다.
4. (벗어나는 순간) $Q$가 딘킨 퀴버이고 $x \ge 0$, $x \ne 0$이라 하자.
   - (i) $x^{[t]} \ge 0$이 아닌 정수 $t \ge 1$이 있고, 그 가운데 가장 작은 것이 있다.
   - (ii) $x$가 $Q$의 양근이고 $t$가 (i)의 가장 작은 정수이면, $x^{[0]}, x^{[1]}, \dots, x^{[t-1]}$은 모두 $Q$의 양근이고 $x^{[t-1]} = e_{j_t}$이며
     $$
     \begin{aligned}
     x &= s_{j_1}\bigl(s_{j_2}(\cdots \\
     &\qquad s_{j_{t-1}}(e_{j_t}) \cdots)\bigr)
     \end{aligned}
     $$
     이다. $t = 1$이면 오른쪽은 $e_{j_1}$이다.
5. (유클리드 그래프에서는 다르다) $Q$가 단순 퀴버이고 바탕 그래프가 유클리드 그래프이며 $\delta$가 그 $\delta$ 벡터이면, 모든 $t \ge 0$에서 $\delta^{[t]} = \delta$이다. 곧 $\delta \ge 0$, $\delta \ne 0$이지만 (4)의 (i)과 같은 $t$는 없다.
:::

:::english
Let $Q$ be a quiver without loops and $n = |Q_0|$. The notation $\mathbb{Z}^{Q_0}$, $x \ge 0$, $e_i$, $(x, y)_Q$, $q_Q$, the reflections $s_i$ at vertices, Dynkin quivers and their positive roots, Euclidean graphs and the vector $\delta$ are as in the corresponding entries.

**Coxeter transformation.** For a sequence $i_1, \dots, i_n$ listing every vertex of $Q$ exactly once,
$$
c = s_{i_n} \circ \cdots \circ s_{i_2} \circ s_{i_1} : \mathbb{Z}^{Q_0} \to \mathbb{Z}^{Q_0}
$$
is the **Coxeter transformation** given by the sequence; $s_{i_1}$ is applied first. For $k \ge 0$ let $c^k$ be the $k$-fold composite, with $c^0$ the identity.

**The repeated sequence.** Let $j_1, j_2, j_3, \dots$ be the sequence repeating $i_1, \dots, i_n$, that is, $j_{kn + r} = i_r$ for $k \ge 0$ and $1 \le r \le n$. For $x \in \mathbb{Z}^{Q_0}$ put $x^{[0]} = x$ and $x^{[t]} = s_{j_t}(x^{[t-1]})$ for $t \ge 1$. Thus $x^{[kn]} = c^k(x)$.

Let $x, y \in \mathbb{Z}^{Q_0}$.

1. (Fixed vectors) $c$ is a bijection, $c(x + y) = c(x) + c(y)$, $(c(x), c(y))_Q = (x, y)_Q$ and $q_Q(c(x)) = q_Q(x)$. We have $c(x) = x$ if and only if $(x, e_i)_Q = 0$ for all $i \in Q_0$.
2. (Powers for Dynkin quivers) If $Q$ is a Dynkin quiver, there is an integer $h \ge 1$ such that $c^h$ is the identity. Moreover $c(x) = x$ implies $x = 0$.
3. (Positive vectors leave) Let $Q$ be a Dynkin quiver and $h \ge 1$ with $c^h$ the identity. If $x \ge 0$ and $x \ne 0$, there is an integer $k$ with $1 \le k \le h - 1$ for which $c^k(x) \ge 0$ fails.
4. (The moment of leaving) Let $Q$ be a Dynkin quiver, $x \ge 0$ and $x \ne 0$.
   - (i) There is an integer $t \ge 1$ for which $x^{[t]} \ge 0$ fails, and there is a smallest one.
   - (ii) If $x$ is a positive root of $Q$ and $t$ is the smallest integer in (i), then $x^{[0]}, x^{[1]}, \dots, x^{[t-1]}$ are all positive roots of $Q$, $x^{[t-1]} = e_{j_t}$ and
     $$
     \begin{aligned}
     x &= s_{j_1}\bigl(s_{j_2}(\cdots \\
     &\qquad s_{j_{t-1}}(e_{j_t}) \cdots)\bigr) .
     \end{aligned}
     $$
     For $t = 1$ the right-hand side is $e_{j_1}$.
5. (Euclidean graphs behave differently) If $Q$ is a simple quiver whose underlying graph is a Euclidean graph and $\delta$ is its $\delta$ vector, then $\delta^{[t]} = \delta$ for all $t \ge 0$. So $\delta \ge 0$ and $\delta \ne 0$, but there is no $t$ as in (4)(i).
:::

## 직관

반사 하나는 좌표 하나만 고칩니다. 모든 꼭짓점을 한 바퀴 돌며 반사하면 모든 좌표가 한 번씩 고쳐집니다. 이 한 바퀴가 콕세터 변환입니다. 한 바퀴를 돌고 제자리에 왔다면 좌표마다 고친 뒤의 값이 고치기 전의 값과 같아야 하므로, 사실은 어느 걸음에서도 아무것도 바뀌지 않은 것입니다. 그래서 움직이지 않는 벡터는 모든 반사에 움직이지 않는 벡터뿐입니다.

딘킨 퀴버에서 반사는 근계의 반사이고, 근계의 반사가 만드는 군은 유한합니다. 그러니 한 바퀴를 여러 번 돌면 제자리로 돌아옵니다. 돌아올 때까지 지나는 벡터를 모두 더하면 한 바퀴 더 돌아도 변하지 않는 벡터가 되고, 그런 벡터는 $0$뿐입니다. 양의 벡터만 더해서는 $0$이 될 수 없으므로 도중에 음수 좌표가 나와야 합니다.

(4)는 그 순간을 자세히 본 것입니다. 양근에서 시작하면 음수가 나오기 직전의 벡터는 언제나 단위벡터입니다. 그러므로 어떤 양근도 정해진 차례의 반사만으로 단위벡터까지 옮길 수 있습니다. 앞의 항목에서는 내려갈 자리를 그때그때 골랐지만, 여기서는 차례를 미리 정해 두어도 됩니다.

## 증명

:::idea
(1)은 걸음마다 서로 다른 좌표를 하나씩만 고친다는 것에서 나온다. (2)는 $\varphi$로 바일 군에 옮기고, (3)은 $x + c(x) + \cdots + c^{h-1}(x)$가 $c$에 움직이지 않는다는 것을 쓴다. (4)의 (ii)는 양근을 반사해 음수 좌표가 나오는 경우가 $e_i$에서 $i$를 반사할 때뿐이라는 앞 항목의 결과이다.
:::

:::hint
$c(x) = x$라 하자. $k$번째 걸음은 $i_k$의 좌표만 고치고, 그 좌표는 다른 걸음에서 고쳐지지 않는다.
:::

:::hint
(3)에서 $y = x + c(x) + \cdots + c^{h-1}(x)$로 두고 $c(y)$를 계산해 보아라.
:::

:::proof
**(1)의 증명.** [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (2)에 의해 반사는 전단사이고 합과 대칭 형식, 티츠 형식을 보존하므로 그 합성인 $c$도 그렇다.

모든 $i$에서 $(x, e_i)_Q = 0$이면 그 항목의 (2)의 (iii)에 의해 모든 $s_i(x) = x$이므로 $c(x) = x$이다. 거꾸로 $c(x) = x$라 하자. $x^{[k]} = s_{i_k}(x^{[k-1]})$($1 \le k \le n$)은 $x^{[k-1]}$과 $i_k$의 좌표에서만 다를 수 있다(그 항목의 (1)). $i_1, \dots, i_n$은 서로 다르므로 $i_k$의 좌표는 $k$번째 걸음에서만 바뀔 수 있다. 따라서 $x^{[k-1]}$의 $i_k$의 좌표는 $x$의 것과 같고, $x^{[k]}$의 $i_k$의 좌표는 $x^{[n]} = c(x) = x$의 것과 같다. 곧 $k$번째 걸음에서 아무 좌표도 바뀌지 않는다. 이것이 모든 $k$에서 성립하므로 $x = x^{[1]} = \cdots = x^{[n]}$이고, 모든 $k$에서 $s_{i_k}(x) = x$이다. 그 항목의 (2)의 (iii)에 의해 $(x, e_{i_k})_Q = 0$이고, $i_1, \dots, i_n$은 모든 꼭짓점이다.

**(2)의 증명.** [[tits-form-of-dynkin-quivers|딘킨 퀴버와 티츠 형식의 양의 정부호성]]의 번호 $\nu$, 함수 $\varphi$, 근계 $\Phi$와 단순근 $\alpha_k$를 쓴다. $i_k = \nu(m_k)$라 하고 $w = s_{\alpha_{m_n}} \cdots s_{\alpha_{m_1}}$로 두면 $w$는 [[weyl-group-of-a-root-system|근계의 바일 군]] $W(\Phi)$의 원소이고, 그 항목의 (2)의 (iii)에 의해 $\varphi \circ c = w \circ \varphi$이다. 바일 군의 (1)의 (v)에 의해 $W(\Phi)$는 유한군이므로 [[order-of-an-element|원소의 위수]]의 (6)에 의해 $w^h$가 항등원인 정수 $h \ge 1$이 있다. 그러면 모든 $x$에서 $\varphi(c^h(x)) = w^h(\varphi(x)) = \varphi(x)$이고, $\varphi$가 단사이므로 $c^h(x) = x$이다.

$c(x) = x$이면 (1)에 의해 모든 $(x, e_i)_Q = 0$이고, [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 (3)의 (iv)에 의해 $2q_Q(x) = \sum_{i \in Q_0} x_i\,(x, e_i)_Q = 0$이다. 딘킨 퀴버의 티츠 형식은 $0$이 아닌 벡터에서 양수이므로 $x = 0$이다.

**(3)의 증명.** $y = \sum_{k=0}^{h-1} c^k(x)$로 두면 $c$가 합을 보존하고 $c^h(x) = x = c^0(x)$이므로
$$
c(y) = \sum_{k=1}^{h} c^k(x) = y
$$
이다. (2)에 의해 $y = 0$이다. $1 \le k \le h - 1$인 모든 $k$에서 $c^k(x) \ge 0$이면(그런 $k$가 없을 때도 포함한다) $y \ge x \ge 0$이고 $x \ne 0$이므로 $y \ne 0$이 되어 모순이다.

**(4)의 증명.** (i) (2)의 $h$를 잡고 (3)의 $k$에 대하여 $t = kn$으로 두면 $x^{[t]} = c^k(x)$이다. 가장 작은 것이 있다는 것은 [[well-ordering-principle|정렬 원리]]의 2이다.

(ii) $0 \le u \le t - 1$이면 $x^{[u]} \ge 0$이고($u = 0$이면 가정, $u \ge 1$이면 $t$가 가장 작기 때문이다), 반사는 티츠 형식을 보존하므로 $q_Q(x^{[u]}) = 1$이다. 따라서 $x^{[u]}$는 양근이다. $x^{[t]} = s_{j_t}(x^{[t-1]})$는 양근이 아니므로 [[positive-roots-as-vectors-with-tits-form-one|티츠 형식의 값이 1인 벡터와 양근]]의 (3)에 의해 $x^{[t-1]} = e_{j_t}$이다. 반사를 두 번 쓰면 항등이므로 $x^{[u-1]} = s_{j_u}(x^{[u]})$이고, 이것을 $u = t - 1, t - 2, \dots, 1$에 차례로 쓰면 적은 식을 얻는다.

**(5)의 증명.** 유클리드 그래프와 δ 벡터의 (2)의 (ii)에 의해 모든 반사가 $\delta$를 그대로 두므로 모든 $t$에서 $\delta^{[t]} = \delta$이다. $\delta$의 값은 모두 $1$ 이상이므로 $\delta \ge 0$, $\delta \ne 0$이다.
:::

## 예시와 반례

:::example[꼭짓점이 하나나 둘인 경우]
꼭짓점이 하나이고 화살표가 없으면 $c(x) = s_1(x) = -x$이고 $c^2$이 항등함수입니다. 바탕 그래프가 $\mathrm{A}_2$이고 꼭짓점을 $1, 2$의 차례로 늘어놓으면 $s_1(x) = (x_2 - x_1, x_2)$, $s_2(x) = (x_1, x_1 - x_2)$이므로 $c(x) = (x_2 - x_1, -x_1)$입니다. $e_1$은 $(-1, -1)$, $(0, 1)$을 거쳐 $e_1$로 돌아오고, $c^3$은 항등함수입니다. 세 벡터의 합은 $0$입니다.
:::

:::example[양근이 단위벡터로 가는 길]
바탕 그래프가 $\mathrm{A}_3$이고 차례가 $1, 2, 3$이라 합시다. $x = (0, 1, 1)$에서 시작하면 $s_1$로 $(1, 1, 1)$, $s_2$로 $(1, 1, 1)$, $s_3$으로 $(1, 1, 0)$, 다시 $s_1$로 $(0, 1, 0)$이 되고, 다음의 $s_2$에서 $(0, -1, 0)$이 되어 처음으로 음수가 나옵니다. $t = 5$이고 $j_5 = 2$이며 직전의 벡터는 $e_2$입니다. 되짚으면 $(0, 1, 1) = s_1(s_2(s_3(s_1(e_2))))$입니다.
:::

:::counterexample[크로네커 퀴버에서는 양의 벡터가 벗어나지 않을 수 있다]
크로네커 퀴버에서 차례를 $1, 2$로 하면 $c(x) = (2x_2 - x_1,\ 3x_2 - 2x_1)$입니다. $e_2 = (0, 1)$에서 시작하면 $(2, 3)$, $(4, 5)$, $(6, 7)$로 끝없이 커지고 음수 좌표는 나오지 않습니다. 좌표의 차가 늘 $1$이므로 티츠 형식의 값은 모두 $1$입니다. 어떤 거듭제곱도 항등함수가 아닙니다.
:::

## 확인 질문

:::check[양근이 아닌 양의 벡터에서 시작해도 벗어나기 직전의 벡터는 단위벡터일까요?]
아닙니다. 바탕 그래프가 $\mathrm{A}_2$일 때 $x = (2, 1)$이면 $s_1(x) = (-1, 1)$이므로 $t = 1$이고, 직전의 벡터는 $(2, 1)$ 자신입니다. $q_Q(x) = 4 + 1 - 2 = 3$이어서 $x$는 근이 아닙니다. (4)의 (i)은 모든 양의 벡터에서 성립하지만 (ii)는 양근에서만 말합니다.
:::

:::check[꼭짓점을 늘어놓는 차례를 바꾸면 콕세터 변환이 달라질까요?]
달라질 수 있습니다. 바탕 그래프가 $\mathrm{A}_2$일 때 $2, 1$의 차례로 하면 $e_1$은 $s_2$로 $(1, 1)$, $s_1$로 $(0, 1)$이 됩니다. $1, 2$의 차례에서는 $(-1, -1)$이었습니다. 두 변환은 서로의 역함수입니다. 그래도 (1)–(4)는 어느 차례에서나 성립합니다.
:::

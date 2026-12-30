---
title: 오일러 형식과 티츠 형식
title_en: Euler Form and Tits Form of a Quiver
aliases: [티츠 형식, 대칭 오일러 형식, 퀴버의 이차형식, 벡터의 받침, Euler form, Tits form, symmetric Euler form, quadratic form of a quiver]
kind: definition
field: ring-theory
msc: ["16G20", "11E12"]
level: undergrad
summary: 퀴버의 꼭짓점마다 정수를 하나씩 놓은 벡터에 대하여, 꼭짓점은 더하고 화살표는 빼는 쌍선형형식인 오일러 형식을 정의한다. 그것을 대칭으로 만든 형식과 이차형식인 티츠 형식은 화살표의 방향에 의존하지 않는다. 단위벡터에서의 값은 고리와 화살표의 개수이고, 화살표를 줄이면 음이 아닌 벡터에서 티츠 형식의 값은 줄지 않는다.
requires: [quiver, representation-of-a-quiver, number-of-elements-is-unique, sum-over-a-finite-set-in-an-abelian-group]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "3.2 The Euler form, p.8; 4.1 Finite graphs 와 Remark 4.1.1, p.13; 4.2 The classification, p.14; Proposition 4.3.1 의 증명, p.15"
    checked: original
    note: "3.2 는 오일러 형식과 대칭 형식을 이 항목과 같은 식으로 정의한다. 4.1 은 유한 그래프의 변과 고리의 개수로 대칭 형식의 단위벡터에서의 값과 이차형식 q 의 식을 정하고, q(x) 가 (x, x) 의 절반이라고 적는다. Remark 4.1.1 은 퀴버의 대칭 형식이 바탕이 되는 그래프의 형식과 같다고 적는다. (2)의 (ii)는 여기서 읽을 수 있는 내용이다. 이 항목은 q 를 오일러 형식의 값으로 정하고, 단위벡터에서의 값은 (3)에서 증명한다. 4.3 의 Proposition 4.3.1 의 증명은 벡터를 받침이 서로소인 두 음이 아닌 벡터로 나누고 그 둘의 대칭 형식의 값이 0 이하라는 것을 쓴다. (4)의 (i)이 이것이다. 예시 '고리 퀴버와 크로네커 퀴버'의 두 퀴버는 4.2 의 유클리드 도형의 첫 계열에서 꼭짓점이 하나와 둘인 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 5.4 (a), p.80; Definition 5.11, Lemma 5.12, p.87"
    checked: original
    note: "Problem 5.4 는 b_ij 를 i 에서 j 로 가는 화살표의 개수라고 적고, 이차형식을 좌표의 제곱의 합에서 모든 i, j 에 걸친 b_ij x_i x_j 의 합의 절반을 뺀 것으로 정의한다. b_ij 를 방향을 잊은 변의 개수로 읽으면 고리가 없는 퀴버에서 이 항목의 티츠 형식과 같다. (a)의 힌트는 일반선형군의 곱이 표현의 공간에 작용할 때의 궤도를 써서 이 값이 양수임을 보이게 한다. Definition 5.11 은 딘킨 도형의 이웃 행렬 R 에서 2I − R 로 쌍선형 형식 B 를 정하고, Lemma 5.12 는 B(x, x) 가 짝수라는 것이다. (1)의 (ii)에서 (x, x) 가 티츠 형식의 값의 두 배인 것과 같은 내용이다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "1.1 The Euler-Ringel form, p.2"
    checked: original
    note: "출처는 오일러–링겔 형식을 Hom 과 Ext¹ 의 차원의 차로 정하고 단순표현의 직합에서 계산해 이 항목의 오일러 형식의 식을 얻는다. 이어서 이 형식이 대칭이 아니라는 것과, 두 차례를 더해 대칭 형식을 만드는 것을 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관·확인 질문과 출처 메모의 부정확한 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
퀴버 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$, 꼭짓점, 화살표, 시작점 $\mathsf{s}(a)$와 끝점 $\mathsf{t}(a)$, 고리, 반대 퀴버 $Q^{\mathrm{op}}$, 화살표의 방향만 바꾼 퀴버, 부분 퀴버, $Q[S]$는 [[quiver|퀴버]]의 것이다. 아벨군 $\mathbb{Z}^{Q_0}$, $x_i$, $x \le y$, $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이다. $x \in \mathbb{Z}^{Q_0}$과 $c \in \mathbb{Z}$에 대하여 $cx$는 $i$에서의 값이 $c x_i$인 원소이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고, $\sum_{i \in Q_0}$, $\sum_{a \in Q_1}$은 덧셈군 $\mathbb{Z}$에서의 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이다.

**오일러 형식.** $x, y \in \mathbb{Z}^{Q_0}$에 대하여
$$
\begin{aligned}
\langle x, y \rangle_Q &= \sum_{i \in Q_0} x_i y_i \\
&\qquad - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\, y_{\mathsf{t}(a)}
\end{aligned}
$$
로 정한 함수 $\langle \cdot, \cdot \rangle_Q : \mathbb{Z}^{Q_0} \times \mathbb{Z}^{Q_0} \to \mathbb{Z}$를 $Q$의 **오일러 형식**(Euler form)이라 한다. 둘째 합에서 첫째 자리의 값은 시작점에서, 둘째 자리의 값은 끝점에서 읽는다.

**대칭 형식과 티츠 형식.**
$$
\begin{aligned}
(x, y)_Q &= \langle x, y \rangle_Q + \langle y, x \rangle_Q, \\
q_Q(x) &= \langle x, x \rangle_Q
\end{aligned}
$$
로 정하고, 앞의 것을 $Q$의 **대칭 형식**(symmetric Euler form), 뒤의 것을 $Q$의 **티츠 형식**(Tits form)이라 한다. $\langle x, y \rangle_Q$는 내적이 아니고, $(x, y)_Q$는 순서쌍 $(x, y)$와 다르다. 두 기호의 아래 첨자는 늘 붙인다.

**화살표의 개수.** $i, j \in Q_0$에 대하여
$$
\begin{aligned}
m_{ij} = \bigl|\{&a \in Q_1 : \\
&\{\mathsf{s}(a), \mathsf{t}(a)\} = \{i, j\}\}\bigr|
\end{aligned}
$$
로 쓴다. $m_{ij} = m_{ji}$이고, $i \ne j$이면 $m_{ij}$는 두 방향을 합친 $i$와 $j$ 사이의 화살표의 개수이며, $m_{ii}$는 $i$에 있는 고리의 개수이다.

**받침.** $x \in \mathbb{Z}^{Q_0}$에 대하여 $\{i \in Q_0 : x_i \ne 0\}$을 $x$의 **받침**이라 한다.

다음이 성립한다. $Q$는 퀴버이고 $x, x', y, y' \in \mathbb{Z}^{Q_0}$, $c \in \mathbb{Z}$이다.

1. (쌍선형)
   - (i) $\langle x + x', y \rangle_Q = \langle x, y \rangle_Q + \langle x', y \rangle_Q$, $\langle x, y + y' \rangle_Q = \langle x, y \rangle_Q + \langle x, y' \rangle_Q$이고 $\langle cx, y \rangle_Q = c\langle x, y \rangle_Q = \langle x, cy \rangle_Q$이다. $(\cdot, \cdot)_Q$에서도 같은 식이 성립하고, $(x, y)_Q = (y, x)_Q$이다.
   - (ii) $(x, x)_Q = 2q_Q(x)$, $q_Q(x + y) = q_Q(x) + q_Q(y) + (x, y)_Q$, $q_Q(cx) = c^2 q_Q(x)$이다. 특히 $q_Q(0) = 0$이고 $q_Q(-x) = q_Q(x)$이다.
2. (방향)
   - (i) $\langle x, y \rangle_{Q^{\mathrm{op}}} = \langle y, x \rangle_Q$이다.
   - (ii) $Q'$이 $Q$에서 화살표의 방향만 바꾼 퀴버이면 $(x, y)_{Q'} = (x, y)_Q$이고 $q_{Q'}(x) = q_Q(x)$이다.
3. (단위벡터에서의 값) $i, j \in Q_0$이라 하자.
   - (i) $\langle e_i, y \rangle_Q = y_i - \sum_{a \in Q_1,\, \mathsf{s}(a) = i} y_{\mathsf{t}(a)}$이고 $\langle x, e_i \rangle_Q = x_i - \sum_{a \in Q_1,\, \mathsf{t}(a) = i} x_{\mathsf{s}(a)}$이다.
   - (ii) $q_Q(e_i) = 1 - m_{ii}$이다. $i \ne j$이면 $(e_i, e_j)_Q = -m_{ij}$이고 $q_Q(e_i + e_j) = 2 - m_{ii} - m_{jj} - m_{ij}$이다.
   - (iii) $(x, e_i)_Q = 2(1 - m_{ii})x_i - \sum_{j \in Q_0 - \{i\}} m_{ij}\, x_j$이다.
   - (iv) $(x, y)_Q = \sum_{i \in Q_0} x_i\,(e_i, y)_Q$이다. 특히 $2q_Q(x) = \sum_{i \in Q_0} x_i\,(x, e_i)_Q$이다.
4. (받침이 겹치지 않을 때) $x$의 받침과 $y$의 받침이 서로소라 하자.
   - (i) $x \ge 0$이고 $y \ge 0$이면 $(x, y)_Q \le 0$이다. 따라서 $q_Q(x + y) \le q_Q(x) + q_Q(y)$이다.
   - (ii) 한 끝은 $x$의 받침에, 다른 끝은 $y$의 받침에 속하는 화살표가 없으면 $(x, y)_Q = 0$이다. 따라서 $q_Q(x + y) = q_Q(x) + q_Q(y)$이다.
5. (부분 퀴버) $Q'$이 $Q$의 부분 퀴버이고 $u, v \in \mathbb{Z}^{Q'_0}$이라 하자. $i \in Q'_0$에서 값이 $u_i$이고 $i \in Q_0 - Q'_0$에서 값이 $0$인 $\mathbb{Z}^{Q_0}$의 원소를 $\bar{u}$로 쓴다.
   - (i) $Q' = Q[Q'_0]$이면 $\langle \bar{u}, \bar{v} \rangle_Q = \langle u, v \rangle_{Q'}$이다. 따라서 $(\bar{u}, \bar{v})_Q = (u, v)_{Q'}$이고 $q_Q(\bar{u}) = q_{Q'}(u)$이다.
   - (ii) $u \ge 0$이면 $q_Q(\bar{u}) \le q_{Q'}(u)$이다.
:::

:::english
Quivers $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$, opposite quivers $Q^{\mathrm{op}}$, quivers obtained by only changing directions of arrows, subquivers and $Q[S]$ are as in the entry on quivers. The abelian group $\mathbb{Z}^{Q_0}$, the relation $x \le y$ and the vectors $e_i$ are as in the entry on representations of quivers. For $c \in \mathbb{Z}$ the element $cx$ has value $c x_i$ at $i$. Sums over finite sets are taken in the additive group $\mathbb{Z}$.

**Euler form.** For $x, y \in \mathbb{Z}^{Q_0}$ put
$$
\begin{aligned}
\langle x, y \rangle_Q &= \sum_{i \in Q_0} x_i y_i \\
&\qquad - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\, y_{\mathsf{t}(a)} .
\end{aligned}
$$
This function is the **Euler form** of $Q$. In the second sum the first argument is read at the source and the second argument at the target.

**Symmetric form and Tits form.** Put
$$
\begin{aligned}
(x, y)_Q &= \langle x, y \rangle_Q + \langle y, x \rangle_Q, \\
q_Q(x) &= \langle x, x \rangle_Q .
\end{aligned}
$$
The former is the **symmetric form** and the latter the **Tits form** of $Q$. Note that $\langle x, y \rangle_Q$ is not an inner product, and $(x, y)_Q$ is not an ordered pair; the subscript is always written.

**Numbers of arrows.** For $i, j \in Q_0$ let $m_{ij}$ be the number of arrows $a$ with $\{\mathsf{s}(a), \mathsf{t}(a)\} = \{i, j\}$. Thus $m_{ij} = m_{ji}$; for $i \ne j$ it counts the arrows between $i$ and $j$ in both directions, and $m_{ii}$ is the number of loops at $i$.

**Support.** The **support** of $x$ is $\{i \in Q_0 : x_i \ne 0\}$.

Let $Q$ be a quiver, $x, x', y, y' \in \mathbb{Z}^{Q_0}$ and $c \in \mathbb{Z}$.

1. (Bilinearity)
   - (i) $\langle \cdot, \cdot \rangle_Q$ is additive in each argument, and $\langle cx, y \rangle_Q = c\langle x, y \rangle_Q = \langle x, cy \rangle_Q$. The same holds for $(\cdot, \cdot)_Q$, which is moreover symmetric.
   - (ii) $(x, x)_Q = 2q_Q(x)$, $q_Q(x + y) = q_Q(x) + q_Q(y) + (x, y)_Q$ and $q_Q(cx) = c^2 q_Q(x)$. In particular $q_Q(0) = 0$ and $q_Q(-x) = q_Q(x)$.
2. (Orientation)
   - (i) $\langle x, y \rangle_{Q^{\mathrm{op}}} = \langle y, x \rangle_Q$.
   - (ii) If $Q'$ is obtained from $Q$ by only changing directions of arrows, then $(x, y)_{Q'} = (x, y)_Q$ and $q_{Q'}(x) = q_Q(x)$.
3. (Values at unit vectors) Let $i, j \in Q_0$.
   - (i) $\langle e_i, y \rangle_Q = y_i - \sum_{a \in Q_1,\, \mathsf{s}(a) = i} y_{\mathsf{t}(a)}$ and $\langle x, e_i \rangle_Q = x_i - \sum_{a \in Q_1,\, \mathsf{t}(a) = i} x_{\mathsf{s}(a)}$.
   - (ii) $q_Q(e_i) = 1 - m_{ii}$. If $i \ne j$, then $(e_i, e_j)_Q = -m_{ij}$ and $q_Q(e_i + e_j) = 2 - m_{ii} - m_{jj} - m_{ij}$.
   - (iii) $(x, e_i)_Q = 2(1 - m_{ii})x_i - \sum_{j \in Q_0 - \{i\}} m_{ij}\, x_j$.
   - (iv) $(x, y)_Q = \sum_{i \in Q_0} x_i\,(e_i, y)_Q$. In particular $2q_Q(x) = \sum_{i \in Q_0} x_i\,(x, e_i)_Q$.
4. (Disjoint supports) Suppose the supports of $x$ and $y$ are disjoint.
   - (i) If $x \ge 0$ and $y \ge 0$, then $(x, y)_Q \le 0$, hence $q_Q(x + y) \le q_Q(x) + q_Q(y)$.
   - (ii) If no arrow has one end in the support of $x$ and the other in the support of $y$, then $(x, y)_Q = 0$, hence $q_Q(x + y) = q_Q(x) + q_Q(y)$.
5. (Subquivers) Let $Q'$ be a subquiver of $Q$ and $u, v \in \mathbb{Z}^{Q'_0}$. Write $\bar{u} \in \mathbb{Z}^{Q_0}$ for the element equal to $u_i$ at $i \in Q'_0$ and to $0$ at $i \in Q_0 - Q'_0$.
   - (i) If $Q' = Q[Q'_0]$, then $\langle \bar{u}, \bar{v} \rangle_Q = \langle u, v \rangle_{Q'}$; hence $(\bar{u}, \bar{v})_Q = (u, v)_{Q'}$ and $q_Q(\bar{u}) = q_{Q'}(u)$.
   - (ii) If $u \ge 0$, then $q_Q(\bar{u}) \le q_{Q'}(u)$.
:::

## 직관

꼭짓점 $i$마다 $x_i$차원의 공간을 놓았다고 합시다. 꼭짓점 $i$에서 기저를 바꾸는 방법은 $x_i \times x_i$ 행렬로 적으므로 수를 $x_i^2$개 고르는 일이고, 화살표 $a$에 놓을 선형사상을 정하는 것은 수를 $x_{\mathsf{s}(a)} x_{\mathsf{t}(a)}$개 고르는 일입니다. $q_Q(x)$는 앞의 개수에서 뒤의 개수를 뺀 것입니다. 이 값이 작을수록 기저를 바꾸는 자유에 견주어 골라야 할 사상이 많습니다. 두 개수를 견주는 어림일 뿐 증명은 아니지만, 이 정수가 표현의 개수와 관계가 있으리라고 짐작하게 합니다.

오일러 형식은 화살표의 방향을 봅니다. 시작점에서는 $x$의 값을, 끝점에서는 $y$의 값을 읽기 때문입니다. 두 자리를 바꾼 것을 더하면 화살표 하나가 $x_{\mathsf{s}(a)}y_{\mathsf{t}(a)} + y_{\mathsf{s}(a)}x_{\mathsf{t}(a)}$를 내놓고, 이 값은 시작점과 끝점을 바꾸어도 그대로입니다. 그래서 대칭 형식과 티츠 형식은 방향을 잊은 그림만으로 계산할 수 있습니다.

(5)의 (ii)는 화살표를 지울수록 뺄 것이 적어진다는 말입니다. 음이 아닌 벡터에서 큰 퀴버의 값은 그 안의 작은 퀴버의 값을 넘지 못합니다. 작은 퀴버에서 값이 $0$ 이하인 벡터를 하나 찾으면, 그것을 품은 큰 퀴버에서도 값이 $0$ 이하입니다.

## 증명

:::idea
모두 정의의 식에서 유한 합을 항별로 계산하는 일이다. 대칭 형식에서 화살표 하나가 내는 항은 시작점과 끝점을 바꾸어도 같다는 것이 (2)이고, 음이 아닌 벡터에서는 화살표마다 빼는 항이 $0$ 이상이라는 것이 (4)와 (5)의 (ii)이다.
:::

:::hint
$(x, y)_Q$를 화살표마다의 합 하나로 묶어 써 보아라. 화살표 $a$의 항에서 $\mathsf{s}(a)$와 $\mathsf{t}(a)$를 바꾸면 어떻게 되는가?
:::

:::hint
(4)에서는 받침이 서로소이므로 $x_i y_i = 0$이다. 남는 것은 화살표의 항뿐이다.
:::

:::proof
유한집합 위의 합의 계산은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (i), (iv), (6)의 (i), (7), (8)을 쓴다. 이 증명에서 "합의 (4)"처럼 부른다.

**(1)의 증명.** (i) $(x_i + x'_i)y_i = x_iy_i + x'_iy_i$이고 $(x_{\mathsf{s}(a)} + x'_{\mathsf{s}(a)})y_{\mathsf{t}(a)} = x_{\mathsf{s}(a)}y_{\mathsf{t}(a)} + x'_{\mathsf{s}(a)}y_{\mathsf{t}(a)}$이므로 합의 (4)의 (i)에 의해 첫째 식이 성립한다. $x_i(y_i + y'_i)$와 $x_{\mathsf{s}(a)}(y_{\mathsf{t}(a)} + y'_{\mathsf{t}(a)})$를 풀어 둘째 식을 얻는다. $(cx_i)y_i = c(x_iy_i) = x_i(cy_i)$이고 화살표의 항에서도 $c$를 묶을 수 있으므로 합의 (6)의 (i)에 의해 셋째 식이 성립한다. $(x, y)_Q$는 $\langle x, y \rangle_Q$와 $\langle y, x \rangle_Q$의 합이므로 같은 식들이 성립하고, 두 항의 차례를 바꾸면 $(y, x)_Q = (x, y)_Q$이다.

(ii) $(x, x)_Q = \langle x, x \rangle_Q + \langle x, x \rangle_Q = 2q_Q(x)$이다. (i)에 의해
$$
\begin{aligned}
&q_Q(x + y) \\
&= \langle x, x \rangle_Q + \langle x, y \rangle_Q \\
&\quad + \langle y, x \rangle_Q + \langle y, y \rangle_Q \\
&= q_Q(x) + (x, y)_Q + q_Q(y)
\end{aligned}
$$
이고 $q_Q(cx) = \langle cx, cx \rangle_Q = c^2\langle x, x \rangle_Q$이다. $c = 0$, $c = -1$로 두면 마지막 문장이다.

**(2)의 증명.** (i) $Q^{\mathrm{op}}$에서 $a$의 시작점은 $\mathsf{t}(a)$, 끝점은 $\mathsf{s}(a)$이므로 화살표의 항은 $x_{\mathsf{t}(a)}y_{\mathsf{s}(a)} = y_{\mathsf{s}(a)}x_{\mathsf{t}(a)}$이고, 이것은 $\langle y, x \rangle_Q$의 화살표의 항이다. 꼭짓점의 항은 $x_iy_i = y_ix_i$로 같다.

(ii) 합의 (4)의 (i)에 의해
$$
\begin{aligned}
(x, y)_Q &= \sum_{i \in Q_0} 2x_iy_i \\
&\quad - \sum_{a \in Q_1} \bigl( x_{\mathsf{s}(a)}y_{\mathsf{t}(a)} \\
&\qquad\qquad + x_{\mathsf{t}(a)}y_{\mathsf{s}(a)} \bigr)
\end{aligned}
$$
이다. $Q' = (Q_0, Q_1, \mathsf{s}', \mathsf{t}')$이라 하면 화살표마다 $\{\mathsf{s}'(a), \mathsf{t}'(a)\} = \{\mathsf{s}(a), \mathsf{t}(a)\}$이므로, $\mathsf{s}'(a) = \mathsf{s}(a)$, $\mathsf{t}'(a) = \mathsf{t}(a)$이거나 $\mathsf{s}'(a) = \mathsf{t}(a)$, $\mathsf{t}'(a) = \mathsf{s}(a)$이다. 어느 경우에도 괄호 안의 값은 같다. 따라서 $(x, y)_{Q'} = (x, y)_Q$이다. (1)의 (ii)에 의해 $2q_{Q'}(x) = (x, x)_{Q'} = (x, x)_Q = 2q_Q(x)$이므로 $q_{Q'}(x) = q_Q(x)$이다.

**(3)의 증명.** (i) $x = e_i$이면 꼭짓점의 항은 $i$의 것 $y_i$만 남는다(합의 (4)의 (iv)). 화살표 $a$의 항은 $\mathsf{s}(a) = i$이면 $y_{\mathsf{t}(a)}$이고 아니면 $0$이므로 합의 (7)의 (iii)에 의해 첫째 식을 얻는다. 둘째 식은 $\langle x, e_i \rangle_Q$에서 화살표 $a$의 항이 $\mathsf{t}(a) = i$이면 $x_{\mathsf{s}(a)}$, 아니면 $0$인 것에서 나온다.

(iii) (i)의 두 식을 $x$에 쓰고 더하면
$$
\begin{aligned}
(x, e_i)_Q &= 2x_i - \sum_{a \in Q_1,\, \mathsf{s}(a) = i} x_{\mathsf{t}(a)} \\
&\qquad - \sum_{a \in Q_1,\, \mathsf{t}(a) = i} x_{\mathsf{s}(a)}
\end{aligned}
$$
이다. $i$의 고리는 두 합에 한 번씩 들어가 $x_i$를 두 번 빼므로 모두 $2m_{ii}x_i$를 뺀다. $i$에 붙은 고리가 아닌 화살표는 두 합 가운데 정확히 하나에 들어가고, 다른 끝 $j \ne i$의 값 $x_j$를 뺀다. 합의 (8)에 의해 이것을 다른 끝 $j$마다 모으면 $j$의 몫은 $m_{ij}x_j$이다.

(ii) (iii)에서 $x = e_i$로 두면 $(e_i, e_i)_Q = 2(1 - m_{ii})$이므로 $q_Q(e_i) = 1 - m_{ii}$이다. $i \ne j$일 때 (iii)에서 $x = e_j$로 두면 $(e_j, e_i)_Q = -m_{ij}$이고, 대칭이므로 $(e_i, e_j)_Q = -m_{ij}$이다. 마지막 식은 (1)의 (ii)에서 나온다.

(iv) (i)에 의해
$$
\begin{aligned}
&\sum_{i \in Q_0} x_i\,\langle e_i, y \rangle_Q \\
&\quad = \sum_{i \in Q_0} x_iy_i \\
&\qquad - \sum_{i \in Q_0}\ \sum_{a \in Q_1,\, \mathsf{s}(a) = i} x_{\mathsf{s}(a)}y_{\mathsf{t}(a)}
\end{aligned}
$$
이고, 화살표마다 시작점이 하나이므로 합의 (8)에 의해 오른쪽은 $\langle x, y \rangle_Q$이다. 화살표를 끝점으로 묶으면 $\sum_{i \in Q_0} x_i\langle y, e_i \rangle_Q = \langle y, x \rangle_Q$도 얻는다. 더하면 첫째 식이다. $y = x$로 두고 (1)과 대칭성을 쓰면 둘째 식이다.

**(4)의 증명.** 모든 $i$에서 $x_i = 0$이거나 $y_i = 0$이므로 $x_iy_i = 0$이고, (2)의 (ii)의 증명에서 적은 식에 의해
$$
\begin{aligned}
(x, y)_Q = -\sum_{a \in Q_1} \bigl( &x_{\mathsf{s}(a)}y_{\mathsf{t}(a)} \\
&+ x_{\mathsf{t}(a)}y_{\mathsf{s}(a)} \bigr)
\end{aligned}
$$
이다. (i)에서는 괄호 안이 모두 $0$ 이상이므로 $(x, y)_Q \le 0$이다. (ii)에서는 괄호 안의 항이 $0$이 아니면 $a$의 한 끝이 $x$의 받침에, 다른 끝이 $y$의 받침에 속하게 되므로 항이 모두 $0$이다. $q_Q$에 관한 문장은 (1)의 (ii)에서 나온다.

**(5)의 증명.** $Q_0 - Q'_0$의 꼭짓점에서 $\bar{u}$와 $\bar{v}$의 값은 $0$이므로 꼭짓점의 항의 합은 $\sum_{i \in Q'_0} u_iv_i$이다. 양 끝 가운데 하나라도 $Q'_0$에 속하지 않는 화살표의 항도 $0$이다. $Q[Q'_0]$의 화살표 집합을 $T$라 하면 합의 (7)의 (iii)에 의해
$$
\langle \bar{u}, \bar{v} \rangle_Q = \sum_{i \in Q'_0} u_iv_i - \sum_{a \in T} u_{\mathsf{s}(a)}v_{\mathsf{t}(a)}
$$
이다. $Q' = Q[Q'_0]$이면 $Q'_1 = T$이므로 (i)이다.

(ii) $Q'$의 화살표의 양 끝은 $Q'_0$에 속하므로 $Q'_1 \subseteq T$이다. $v = u$로 두고 합의 (7)의 (ii)를 쓰면
$$
\begin{aligned}
q_Q(\bar{u}) &= q_{Q'}(u) \\
&\qquad - \sum_{a \in T - Q'_1} u_{\mathsf{s}(a)}u_{\mathsf{t}(a)}
\end{aligned}
$$
이고, $u \ge 0$이므로 빼는 합은 $0$ 이상이다.
:::

## 예시와 반례

:::example[화살표 하나]
화살표가 $a : 1 \to 2$ 하나인 퀴버에서
$$
\begin{aligned}
\langle x, y \rangle_Q &= x_1y_1 + x_2y_2 - x_1y_2, \\
q_Q(x) &= x_1^2 - x_1x_2 + x_2^2
\end{aligned}
$$
입니다. $\langle e_1, e_2 \rangle_Q = -1$이지만 $\langle e_2, e_1 \rangle_Q = 0$입니다. 오일러 형식은 대칭이 아니고, 그 차이가 화살표의 방향을 말해 줍니다. $4q_Q(x) = (2x_1 - x_2)^2 + 3x_2^2$이므로 $x \ne 0$이면 $q_Q(x) > 0$입니다.
:::

:::example[고리 퀴버와 크로네커 퀴버]
고리 퀴버에서는 $q_Q(x) = x_1^2 - x_1^2 = 0$입니다. 고리를 $m$개로 늘리면 $q_Q(x) = (1 - m)x_1^2$입니다. 크로네커 퀴버에서는 $q_Q(x) = x_1^2 + x_2^2 - 2x_1x_2 = (x_1 - x_2)^2$이므로 음수가 되지 않지만 $x_1 = x_2$이면 $0$입니다. 꼭짓점 $1$, $2$ 사이의 화살표가 셋이면 $q_Q(e_1 + e_2) = 2 - 3 = -1$로 음수도 나옵니다.
:::

:::counterexample[음수 좌표가 있으면 화살표를 지울 때 값이 커지지 않을 수 있다]
(5)의 (ii)에서 $u \ge 0$이라는 조건은 뺄 수 없습니다. 화살표 $1 \to 2$ 하나인 $Q$와 그 화살표를 지운 부분 퀴버 $Q'$에서 $u = (1, -1)$이라 합시다. $q_{Q'}(u) = 2$이지만 $q_Q(\bar{u}) = 1 + 1 + 1 = 3$입니다. 좌표의 부호가 다르면 화살표는 값을 빼는 것이 아니라 더합니다.
:::

## 확인 질문

:::check[오일러 형식만 알면 화살표의 개수를 방향까지 알 수 있을까요?]
고리가 아닌 화살표는 그렇습니다. (3)의 (i)에 의해 $i \ne j$이면 $\langle e_i, e_j \rangle_Q$는 $i$에서 $j$로 가는 화살표의 개수에 $-1$을 곱한 것입니다. 고리의 개수는 $\langle e_i, e_i \rangle_Q = 1 - m_{ii}$에서 읽습니다. 티츠 형식만 알면 방향은 알 수 없고 두 방향을 합친 $m_{ij}$만 알 수 있습니다.
:::

:::check[서로 이어지지 않은 두 퀴버를 나란히 놓은 퀴버의 티츠 형식은 무엇일까요?]
두 티츠 형식의 합입니다. 벡터 $x$를 두 조각의 꼭짓점에 놓인 부분으로 나누면, 조각 사이에 화살표가 없으므로 (4)의 (ii)에 의해 $q_Q(x)$는 두 부분의 값의 합이고, (5)의 (i)에 의해 각 부분의 값은 조각의 티츠 형식의 값입니다. 여기서는 음수 좌표가 있어도 됩니다.
:::

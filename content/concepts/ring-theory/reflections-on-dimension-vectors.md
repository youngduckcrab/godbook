---
title: 차원벡터의 반사
title_en: Reflections on Dimension Vectors
aliases: [싱크, 소스, 싱크와 소스, 화살표를 뒤집은 퀴버, 퀴버의 단순 반사, sink, source, reflection at a vertex, reversing arrows at a vertex, simple reflection of a quiver]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 퀴버의 고리가 없는 꼭짓점마다 정수 벡터의 그 자리 하나만 바꾸는 반사가 있다. 반사는 두 번 하면 제자리로 돌아오고 대칭 형식과 티츠 형식을 보존한다. 꼭짓점이 싱크나 소스이면 그 꼭짓점에 붙은 화살표를 모두 뒤집은 퀴버의 오일러 형식으로 옮겨 가며, 이때 대칭으로 만들지 않은 오일러 형식도 보존한다.
requires: [quiver, representation-of-a-quiver, tits-form-of-a-quiver, inverse-function]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "3.1 Orientations, p.8; 3.2 The Euler form, p.8; 4.4 The Coxeter transformation, Lemma 4.4.2, Lemma 4.4.3, p.16"
    checked: original
    note: "3.1 은 싱크와 소스, 한 꼭짓점에 붙은 화살표를 모두 뒤집은 퀴버를 정의한다. 3.2 는 고리가 없는 퀴버에서 꼭짓점의 반사를 (x, e_i) 를 (e_i, e_i) 로 나눈 식으로 정의하고, 두 번 하면 항등이고 대칭 형식을 보존한다는 것을 쉽게 확인된다고만 적는다. 고리가 없으면 (e_i, e_i) = 2 이므로 이 항목의 식과 같다. Lemma 4.4.2 의 (2)는 허용 순서를 따라 모든 꼭짓점에서 반사한 콕세터 변환이 오일러 형식을 보존한다는 것이고, (3)의 (ii)는 그것을 꼭짓점 하나의 반사마다 적은 꼴이다. Lemma 4.4.3 의 증명은 반사에 움직이지 않는 것과 (x, e_i) = 0 인 것이 같다는 (2)의 (iii)을 쓴다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 5.20, Remark 5.21, p.89; Definition 5.24, Definition 5.25, p.90; Proposition 5.31 의 증명, p.93"
    checked: original
    note: "Definition 5.20 은 딘킨 도형에서 양근마다 반사를 정의하고 단순근의 반사를 s_i 로 쓰며, Remark 5.21 은 그것이 α 를 −α 로 보내고 B 를 보존한다고 적는다. Definition 5.24 는 싱크와 소스를, Definition 5.25 는 싱크나 소스의 화살표를 모두 뒤집은 퀴버를 이 항목과 같은 뜻으로 정의한다. Proposition 5.31 의 증명에 싱크에서 새 좌표가 들어오는 화살표의 시작점의 값의 합에서 원래 좌표를 뺀 것이라는 계산이 나온다. (1)의 싱크의 식과 같다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "1.2 The Weyl group associated to Q, p.2–3; 3 Reflection functors, p.5"
    checked: original
    note: "1.2 는 (β, β) 가 0 이 아닌 벡터 β 의 반사를 정의하고, 단위벡터의 반사를 s_i 로 쓰며, 대칭 형식이 보존된다는 것과 두 번 하면 항등이라는 것을 적는다. 3절은 싱크와 소스, 거기 붙은 화살표를 모두 뒤집은 퀴버를 정의한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관·확인 질문과 출처 메모의 부정확한 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 고리, 화살표의 방향만 바꾼 퀴버는 그 항목의 것이고, $\mathbb{Z}^{Q_0}$, $x_i$, $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이다. 오일러 형식 $\langle x, y \rangle_Q$, 대칭 형식 $(x, y)_Q$, 티츠 형식 $q_Q$, $cx$, $i$와 $j$ 사이의 화살표의 개수 $m_{ij}$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 것이다.

**싱크와 소스.** $i \in Q_0$이 $Q$의 **싱크**(sink)인 것은 정확히 $\mathsf{s}(a) = i$인 화살표 $a$가 없을 때이고, **소스**(source)인 것은 정확히 $\mathsf{t}(a) = i$인 화살표 $a$가 없을 때이다. 곧 나가는 화살표가 없으면 싱크, 들어오는 화살표가 없으면 소스이다. 붙은 화살표가 없는 꼭짓점은 싱크이면서 소스이고, 고리가 있는 꼭짓점은 둘 다 아니다.

**화살표 뒤집기.** $i \in Q_0$에 대하여, $\mathsf{s}(a) = i$이거나 $\mathsf{t}(a) = i$인 모든 화살표 $a$의 시작점과 끝점을 서로 바꾸고 나머지는 그대로 둔 퀴버를 $\sigma_iQ$로 쓴다.

**반사.** $i \in Q_0$에 고리가 없다고 하자. $x \in \mathbb{Z}^{Q_0}$에 대하여
$$
s_i(x) = x - (x, e_i)_Q\, e_i
$$
로 정한 함수 $s_i : \mathbb{Z}^{Q_0} \to \mathbb{Z}^{Q_0}$을 꼭짓점 $i$의 **반사**(reflection)라 한다.

다음이 성립한다. $x, y \in \mathbb{Z}^{Q_0}$, $c \in \mathbb{Z}$이고, $i$는 고리가 없는 $Q$의 꼭짓점이다.

1. (좌표) $j \ne i$이면 $s_i(x)_j = x_j$이고
   $$
   s_i(x)_i = -x_i + \sum_{j \in Q_0 - \{i\}} m_{ij}\, x_j
   $$
   이다. $i$가 싱크이면 $s_i(x)_i = -x_i + \sum_{a \in Q_1,\, \mathsf{t}(a) = i} x_{\mathsf{s}(a)}$이고, 소스이면 $s_i(x)_i = -x_i + \sum_{a \in Q_1,\, \mathsf{s}(a) = i} x_{\mathsf{t}(a)}$이다.
2. (반사의 성질)
   - (i) $s_i(x + y) = s_i(x) + s_i(y)$, $s_i(cx) = c\,s_i(x)$, $s_i(e_i) = -e_i$이고 $s_i(s_i(x)) = x$이다. 따라서 $s_i$는 전단사이고 역함수는 $s_i$ 자신이다.
   - (ii) $(s_i(x), s_i(y))_Q = (x, y)_Q$이고 $q_Q(s_i(x)) = q_Q(x)$이다.
   - (iii) $s_i(x) = x$인 것은 정확히 $(x, e_i)_Q = 0$일 때이다.
   - (iv) $Q'$이 $Q$에서 화살표의 방향만 바꾼 퀴버이면 $i$는 $Q'$에서도 고리가 없고, $Q'$에서 정한 꼭짓점 $i$의 반사는 $s_i$와 같다.
3. (싱크와 소스에서 뒤집기)
   - (i) $\sigma_iQ$는 $Q$에서 화살표의 방향만 바꾼 퀴버이고 $\sigma_i(\sigma_iQ) = Q$이다. $i$가 $Q$의 싱크인 것은 정확히 $i$가 $\sigma_iQ$의 소스일 때이고, $Q$의 소스인 것은 정확히 $\sigma_iQ$의 싱크일 때이다.
   - (ii) $i$가 $Q$의 싱크이거나 소스이면 $\langle s_i(x), s_i(y) \rangle_{\sigma_iQ} = \langle x, y \rangle_Q$이다.
4. (싱크와 소스에서의 값) $i$가 $Q$의 싱크이면 $\langle e_i, y \rangle_Q = y_i$이고 $\langle y, e_i \rangle_Q = (y, e_i)_Q - y_i$이다. $i$가 $Q$의 소스이면 $\langle y, e_i \rangle_Q = y_i$이고 $\langle e_i, y \rangle_Q = (y, e_i)_Q - y_i$이다.
5. (움직이지 않는 벡터) $\delta \in \mathbb{Z}^{Q_0}$이고 $(\delta, e_i)_Q = 0$이라 하자. 그러면 $s_i(\delta) = \delta$이고 $(s_i(x), \delta)_Q = (x, \delta)_Q$이다. $i$가 싱크이거나 소스이면 $\langle s_i(x), \delta \rangle_{\sigma_iQ} = \langle x, \delta \rangle_Q$이다. $i$가 싱크이면 $\langle e_i, \delta \rangle_Q = \delta_i$이고, 소스이면 $\langle e_i, \delta \rangle_Q = -\delta_i$이다.
:::

:::english
Let $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ be a quiver. Loops and quivers obtained by only changing directions of arrows are as in the entry on quivers; $\mathbb{Z}^{Q_0}$, $x_i$ and $e_i$ are as in the entry on representations of quivers. The Euler form $\langle x, y \rangle_Q$, the symmetric form $(x, y)_Q$, the Tits form $q_Q$, the multiple $cx$ and the number $m_{ij}$ of arrows between $i$ and $j$ are as in the entry on the Euler and Tits forms.

**Sinks and sources.** A vertex $i$ is a **sink** if and only if there is no arrow $a$ with $\mathsf{s}(a) = i$, and a **source** if and only if there is no arrow $a$ with $\mathsf{t}(a) = i$. A vertex touching no arrow is both, and a vertex carrying a loop is neither.

**Reversing arrows.** For $i \in Q_0$ let $\sigma_iQ$ be the quiver obtained by interchanging source and target of every arrow $a$ with $\mathsf{s}(a) = i$ or $\mathsf{t}(a) = i$ and leaving the rest unchanged.

**Reflections.** Suppose $i$ carries no loop. The function $s_i : \mathbb{Z}^{Q_0} \to \mathbb{Z}^{Q_0}$ given by
$$
s_i(x) = x - (x, e_i)_Q\, e_i
$$
is the **reflection** at the vertex $i$.

Let $x, y \in \mathbb{Z}^{Q_0}$, $c \in \mathbb{Z}$, and let $i$ be a vertex of $Q$ carrying no loop.

1. (Coordinates) If $j \ne i$, then $s_i(x)_j = x_j$, and
   $$
   s_i(x)_i = -x_i + \sum_{j \in Q_0 - \{i\}} m_{ij}\, x_j .
   $$
   If $i$ is a sink, then $s_i(x)_i = -x_i + \sum_{a \in Q_1,\, \mathsf{t}(a) = i} x_{\mathsf{s}(a)}$; if $i$ is a source, then $s_i(x)_i = -x_i + \sum_{a \in Q_1,\, \mathsf{s}(a) = i} x_{\mathsf{t}(a)}$.
2. (Properties)
   - (i) $s_i(x + y) = s_i(x) + s_i(y)$, $s_i(cx) = c\,s_i(x)$, $s_i(e_i) = -e_i$ and $s_i(s_i(x)) = x$. Hence $s_i$ is a bijection equal to its own inverse.
   - (ii) $(s_i(x), s_i(y))_Q = (x, y)_Q$ and $q_Q(s_i(x)) = q_Q(x)$.
   - (iii) $s_i(x) = x$ if and only if $(x, e_i)_Q = 0$.
   - (iv) If $Q'$ is obtained from $Q$ by only changing directions of arrows, then $i$ carries no loop in $Q'$ and the reflection at $i$ defined by $Q'$ equals $s_i$.
3. (Reversal at a sink or a source)
   - (i) $\sigma_iQ$ is obtained from $Q$ by only changing directions of arrows, and $\sigma_i(\sigma_iQ) = Q$. The vertex $i$ is a sink of $Q$ if and only if it is a source of $\sigma_iQ$, and a source of $Q$ if and only if it is a sink of $\sigma_iQ$.
   - (ii) If $i$ is a sink or a source of $Q$, then $\langle s_i(x), s_i(y) \rangle_{\sigma_iQ} = \langle x, y \rangle_Q$.
4. (Values at sinks and sources) If $i$ is a sink of $Q$, then $\langle e_i, y \rangle_Q = y_i$ and $\langle y, e_i \rangle_Q = (y, e_i)_Q - y_i$. If $i$ is a source of $Q$, then $\langle y, e_i \rangle_Q = y_i$ and $\langle e_i, y \rangle_Q = (y, e_i)_Q - y_i$.
5. (Fixed vectors) Let $\delta \in \mathbb{Z}^{Q_0}$ with $(\delta, e_i)_Q = 0$. Then $s_i(\delta) = \delta$ and $(s_i(x), \delta)_Q = (x, \delta)_Q$. If $i$ is a sink or a source, then $\langle s_i(x), \delta \rangle_{\sigma_iQ} = \langle x, \delta \rangle_Q$. If $i$ is a sink, then $\langle e_i, \delta \rangle_Q = \delta_i$; if $i$ is a source, then $\langle e_i, \delta \rangle_Q = -\delta_i$.
:::

## 직관

반사는 한 꼭짓점의 수만 고쳐 쓰는 조작입니다. 새 수는 이웃한 꼭짓점의 수를 화살표마다 하나씩 모두 더한 다음 원래 수를 뺀 것입니다. 이웃의 합을 $N$이라 하면 $x_i$를 $N - x_i$로 바꾸는 것이므로, 한 번 더 하면 $N - (N - x_i) = x_i$로 돌아옵니다. 수직선에서 $N/2$을 가운데에 두고 뒤집는 것과 같습니다.

$x_i$만 움직인다고 보면 $q_Q(x)$는 $x_i^2 - Nx_i$에 $x_i$와 관계없는 수를 더한 이차식입니다. 이 식은 $x_i$와 $N - x_i$에서 값이 같습니다. 반사가 티츠 형식을 보존하는 까닭입니다.

오일러 형식은 방향을 보므로 사정이 다릅니다. 싱크 $i$에서 화살표를 모두 뒤집으면 $x_{\mathsf{s}(a)}y_i$를 빼던 것이 $x_iy_{\mathsf{s}(a)}$를 빼는 것으로 바뀝니다. 이 변화가 좌표를 반사할 때 생기는 변화와 정확히 상쇄됩니다. 화살표가 들어오기도 하고 나가기도 하는 꼭짓점에서는 이런 상쇄가 일어나지 않을 수 있습니다.

## 증명

:::idea
(1)과 (2)는 $(e_i, e_i)_Q = 2$라는 사실에서 바로 나온다. (3)의 (ii)는 싱크일 때 두 오일러 형식의 차를 $i$에 붙은 화살표의 항만으로 계산해 맞추고, 소스일 때는 $\sigma_iQ$에 싱크의 결과를 쓴다.
:::

:::hint
고리가 없으므로 $(e_i, e_i)_Q = 2$이다. $(s_i(x), e_i)_Q$를 계산해 보아라.
:::

:::hint
(3)의 (ii)에서 $i$가 싱크이면 $\sigma_iQ$에서는 소스이다. $\langle s_i(x), s_i(y) \rangle_{\sigma_iQ}$를 쌍선형으로 풀고 (4)를 $\sigma_iQ$에 써 보아라.
:::

:::proof
$p = (x, e_i)_Q$, $r = (y, e_i)_Q$로 쓴다. $i$에 고리가 없으므로 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 (3)의 (ii)에 의해 $q_Q(e_i) = 1$이고, 그 항목의 (1)의 (ii)에 의해 $(e_i, e_i)_Q = 2$이다. 쌍선형이라는 것은 그 항목의 (1)의 (i)이다.

**(1)의 증명.** $j \ne i$이면 $(e_i)_j = 0$이므로 $s_i(x)_j = x_j$이다. [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 (3)의 (iii)과 $m_{ii} = 0$에 의해 $p = 2x_i - \sum_{j \in Q_0 - \{i\}} m_{ij}x_j$이므로 $s_i(x)_i = x_i - p$는 적은 식이다. $i$가 싱크이면 $\mathsf{s}(a) = i$인 화살표가 없으므로 그 항목의 (3)의 (i)에 의해 $\langle e_i, x \rangle_Q = x_i$이고
$$
\begin{aligned}
p &= \langle x, e_i \rangle_Q + \langle e_i, x \rangle_Q \\
&= 2x_i - \sum_{a \in Q_1,\, \mathsf{t}(a) = i} x_{\mathsf{s}(a)}
\end{aligned}
$$
이다. $i$가 소스이면 $\mathsf{t}(a) = i$인 화살표가 없으므로 $\langle x, e_i \rangle_Q = x_i$이고 $p = 2x_i - \sum_{a \in Q_1,\, \mathsf{s}(a) = i} x_{\mathsf{t}(a)}$이다. 두 경우 모두 $x_i - p$가 적은 식이다.

**(4)의 증명.** 방금 본 대로 싱크이면 모든 $y$에서 $\langle e_i, y \rangle_Q = y_i$이고, 소스이면 $\langle y, e_i \rangle_Q = y_i$이다. 나머지 식은 $(y, e_i)_Q = \langle y, e_i \rangle_Q + \langle e_i, y \rangle_Q$에서 나온다.

**(2)의 증명.** (i) $(x + y, e_i)_Q = p + r$이고 $(cx, e_i)_Q = cp$이므로 앞의 두 식이 성립한다. $s_i(e_i) = e_i - 2e_i = -e_i$이다. 따라서
$$
\begin{aligned}
s_i(s_i(x)) &= s_i(x) - p\, s_i(e_i) \\
&= (x - p\,e_i) + p\,e_i = x
\end{aligned}
$$
이다. $s_i \circ s_i$가 항등함수이므로 [[inverse-function|역관계와 역함수]]에서 정한 뜻으로 $s_i$는 자신의 역함수이고 전단사이다.

(ii) 쌍선형으로 풀면
$$
\begin{aligned}
&(x - p\,e_i,\ y - r\,e_i)_Q \\
&\quad = (x, y)_Q - r\,(x, e_i)_Q \\
&\qquad - p\,(e_i, y)_Q + pr\,(e_i, e_i)_Q \\
&\quad = (x, y)_Q - rp - pr + 2pr \\
&\quad = (x, y)_Q
\end{aligned}
$$
이다. $y = x$로 두면 $2q_Q(s_i(x)) = 2q_Q(x)$이다.

(iii) $s_i(x) = x$는 $p\,e_i = 0$과 같고, $e_i$의 $i$에서의 값이 $1$이므로 $p = 0$과 같다.

(iv) [[quiver|퀴버]]의 (1)에 의해 두 퀴버의 고리는 같고, [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 (2)의 (ii)에 의해 $(x, e_i)_{Q'} = (x, e_i)_Q$이다.

**(3)의 증명.** (i) 화살표마다 양 끝의 집합은 그대로이므로 $\sigma_iQ$는 방향만 바꾼 퀴버이다. 한 끝이 $i$인 화살표는 $Q$와 $\sigma_iQ$에서 같으므로, 두 번 뒤집으면 $Q$로 돌아온다. $\sigma_iQ$에서 끝점이 $i$인 화살표는 $Q$에서 시작점이 $i$인 화살표이고, 그 역도 성립한다. 따라서 싱크와 소스가 서로 바뀐다.

(ii) 먼저 $i$가 $Q$의 싱크라 하자. $Q' = \sigma_iQ$로 쓰면 $i$는 $Q'$의 소스이고, 대칭 형식은 $Q$와 $Q'$에서 같다. (4)를 $Q'$에 쓰면 $\langle x, e_i \rangle_{Q'} = x_i$, $\langle e_i, y \rangle_{Q'} = r - y_i$이고 $\langle e_i, e_i \rangle_{Q'} = q_{Q'}(e_i) = 1$이다. 따라서
$$
\begin{aligned}
&\langle x - p\,e_i,\ y - r\,e_i \rangle_{Q'} \\
&\quad = \langle x, y \rangle_{Q'} - r x_i - p(r - y_i) + pr \\
&\quad = \langle x, y \rangle_{Q'} - r x_i + p y_i
\end{aligned}
$$
이다. 한편 $Q$와 $Q'$의 오일러 형식은 $\mathsf{t}(a) = i$인 화살표 $a$의 항만 다르다. 그런 $a$에서 $j = \mathsf{s}(a)$라 하면 $Q$에서는 $x_jy_i$를, $Q'$에서는 $x_iy_j$를 뺀다. 이런 화살표 전체에서 $x_{\mathsf{s}(a)}$의 합을 $X$, $y_{\mathsf{s}(a)}$의 합을 $Y$라 하면 (1)의 증명에서 $X = 2x_i - p$, $Y = 2y_i - r$이므로
$$
\begin{aligned}
&\langle x, y \rangle_Q - \langle x, y \rangle_{Q'} \\
&\quad = x_iY - X y_i \\
&\quad = x_i(2y_i - r) - (2x_i - p)y_i \\
&\quad = -r x_i + p y_i
\end{aligned}
$$
이다. 두 식을 견주면 $\langle s_i(x), s_i(y) \rangle_{Q'} = \langle x, y \rangle_Q$이다.

이제 $i$가 $Q$의 소스라 하자. (i)에 의해 $i$는 $\sigma_iQ$의 싱크이고 $\sigma_i(\sigma_iQ) = Q$이다. (2)의 (iv)에 의해 두 퀴버의 $i$의 반사는 같다. 싱크의 경우를 퀴버 $\sigma_iQ$와 두 벡터 $s_i(x)$, $s_i(y)$에 쓰면
$$
\begin{aligned}
&\langle s_i(s_i(x)), s_i(s_i(y)) \rangle_Q \\
&\quad = \langle s_i(x), s_i(y) \rangle_{\sigma_iQ}
\end{aligned}
$$
이고, (2)의 (i)에 의해 왼쪽은 $\langle x, y \rangle_Q$이다.

**(5)의 증명.** (2)의 (iii)에 의해 $s_i(\delta) = \delta$이다. (2)의 (ii)와 (3)의 (ii)에서 $y = \delta$로 두면 형식에 관한 두 식이 나온다. 마지막 문장은 (4)에서 $y = \delta$로 두고 $(\delta, e_i)_Q = 0$을 쓴 것이다.
:::

## 예시와 반례

:::example[화살표 둘이 한 꼭짓점으로 들어오는 퀴버]
$1 \to 2 \leftarrow 3$에서 $2$는 싱크이고 $1$, $3$은 소스입니다. $s_2(x) = (x_1,\ x_1 + x_3 - x_2,\ x_3)$입니다. $e_1$에서 시작해 $s_2(e_1) = (1, 1, 0)$, $s_3(1, 1, 0) = (1, 1, 1)$을 얻고, $s_2(1, 1, 1) = (1, 1, 1)$입니다. 이 벡터들의 티츠 형식의 값은 모두 $1$입니다. $\sigma_2Q$는 $1 \leftarrow 2 \to 3$이고 여기서는 $2$가 소스입니다.
:::

:::example[크로네커 퀴버]
$a, b : 1 \to 2$에서 $s_1(x) = (2x_2 - x_1,\ x_2)$, $s_2(x) = (x_1,\ 2x_1 - x_2)$입니다. $e_1 = (1, 0)$에 $s_2$와 $s_1$을 번갈아 쓰면 $(1, 2)$, $(3, 2)$, $(3, 4)$, $(5, 4)$로 끝없이 커집니다. $\delta = (1, 1)$은 $(\delta, e_1)_Q = (\delta, e_2)_Q = 0$이므로 두 반사에 움직이지 않습니다.
:::

:::counterexample[싱크도 소스도 아닌 꼭짓점에서는 오일러 형식이 보존되지 않을 수 있다]
$1 \to 2 \to 3$의 꼭짓점 $2$는 싱크도 소스도 아닙니다. $\sigma_2Q$는 $1 \leftarrow 2 \leftarrow 3$입니다. $s_2(e_1) = e_1 + e_2$, $s_2(e_3) = e_2 + e_3$이고, $\sigma_2Q$에서 $\langle e_1 + e_2,\ e_2 + e_3 \rangle = 1$입니다. 꼭짓점 $2$의 항이 $1$이고, 화살표 $2 \to 1$과 $3 \to 2$의 항은 $0$이기 때문입니다. 그러나 $Q$에서는 $\langle e_1, e_3 \rangle_Q = 0$입니다. 대칭 형식의 값은 두 쪽 모두 $0$입니다.
:::

## 확인 질문

:::check[고리가 있는 꼭짓점에서 같은 식으로 함수를 정하면 무엇이 잘못될까요?]
고리가 하나이면 $(e_i, e_i)_Q = 0$이므로 $x - (x, e_i)_Q\, e_i$는 $e_i$를 $e_i$로 보냅니다. $e_i$를 $-e_i$로 뒤집지 못하고, 이웃한 꼭짓점이 있으면 두 번 해도 제자리로 돌아오지 않는 벡터가 생깁니다. 고리가 하나이고 화살표 하나로 이웃 $j$와 이어진 꼭짓점 $i$에서 $x = e_j$로 두면 $(e_j, e_i)_Q = -1$이므로 $e_j$, $e_j + e_i$, $e_j + 2e_i$로 계속 달라집니다.
:::

:::check[음이 아닌 벡터를 반사하면 다시 음이 아닌 벡터일까요?]
그렇지 않을 수 있습니다. $s_i(e_i) = -e_i$가 가장 간단한 예입니다. (1)에 의해 $x \ge 0$일 때 $s_i(x) \ge 0$인 것은 정확히 $x_i$가 이웃의 합 $\sum_{j \in Q_0 - \{i\}} m_{ij}x_j$ 이하일 때입니다.
:::

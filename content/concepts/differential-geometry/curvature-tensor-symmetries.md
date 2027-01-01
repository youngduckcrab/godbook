---
title: 곡률의 대칭
title_en: "Symmetries of the Curvature Tensor"
aliases: ["첫째 비앙키 항등식", "곡률 텐서의 대칭성", "first Bianchi identity", "cyclic curvature identity", "symmetries of the Riemann tensor"]
kind: theorem
field: differential-geometry
msc: ["53B20", "15A69"]
level: undergrad
summary: "리만 곡률을 계량과 내적한 네 자리의 식이 두 자리씩 부호를 바꾸는 대칭과 첫째 비앙키 항등식, 앞뒤 짝을 바꾸는 대칭을 갖는다는 것을 증명한다. 이런 대칭을 가진 네 자리의 선형 함수가 네 벡터 가운데 둘씩 같은 값만으로 정해진다는 것도 보인다."
requires: [smooth-manifold-in-rn, riemannian-metric, riemann-curvature-tensor, vector-space, lie-bracket-on-a-manifold, levi-civita-connection]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Riemann curvature 절, 대칭의 명제 (원고 231–332행)"
    checked: original
    note: "출처는 (1), (2)를 첨자 표기의 대칭으로 적고 첫째 비앙키 항등식과 짝의 대칭을 증명한다. 짝의 대칭은 팔면체의 그림으로 설명하며, 여기서는 (5)의 (i)로 떼어 식 두 개를 더해 얻는다."
  - ref: chua-riemannian-geometry
    loc: "Sectional curvature 소소절의 보조정리 (원고 348–378행)"
    checked: original
    note: "출처의 보조정리는 대칭을 가진 두 사중선형 함수가 둘씩 같은 벡터에서 값이 같으면 서로 같다는 것이다. (5)의 (ii)는 두 함수의 차에 대한 같은 말이고, 극화하는 순서도 비슷하다."
  - ref: bishop-riemannian-geometry
    loc: "6.1 Curvature Symmetries, 식 (2)–(5), p.35"
    checked: original
    note: "출처는 틀 다발 위의 형식으로 대칭을 증명하고, 첫째 비앙키 항등식을 순환 항등식이라 부른다. R의 부호가 이 항목과 반대이지만 대칭의 식은 같다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고 $R$는 $(M, g)$의 [[riemann-curvature-tensor|리만 곡률]]이다. $p \in M$이고 $v, w, z, y \in T_pM$이면 다음이 성립한다. $g$는 $g_p$를 줄인 것이다.

1. (앞의 두 자리) $R(v, w)z = -R(w, v)z$이다.
2. (뒤의 두 자리)
   $$
   \begin{aligned}
   &g(R(v, w)z, y) \\
   &\quad = -g(R(v, w)y, z)
   \end{aligned}
   $$
   이다. 특히 $g(R(v, w)z, z) = 0$이다.
3. (첫째 비앙키 항등식)
   $$
   \begin{aligned}
   &R(v, w)z + R(w, z)v \\
   &\quad + R(z, v)w = 0
   \end{aligned}
   $$
   이다.
4. (짝의 대칭)
   $$
   \begin{aligned}
   &g(R(v, w)z, y) \\
   &\quad = g(R(z, y)v, w)
   \end{aligned}
   $$
   이다.
5. (선형대수) $E$가 [[vector-space|벡터공간]]이고 $S : E \times E \times E \times E \to \mathbb{R}$가 네 자리 각각에 대하여 선형이며, 모든 $v, w, z, y \in E$에서 다음 셋을 만족한다고 하자.
   - (가) $S(v, w, z, y) = -S(w, v, z, y)$이다.
   - (나) $S(v, w, z, y) = -S(v, w, y, z)$이다.
   - (다) $S(v, w, z, y) + S(w, z, v, y) + S(z, v, w, y) = 0$이다.

   이런 $S$를 $E$ 위의 **곡률형 함수**라 한다. 그러면 다음이 성립한다.
   - (i) 모든 $v, w, z, y \in E$에서 $S(v, w, z, y) = S(z, y, v, w)$이다.
   - (ii) 모든 $v, w \in E$에서 $S(v, w, w, v) = 0$이면 $S = 0$이다.

   곡률형 함수의 합과 실수배는 곡률형 함수이다. (1)–(3)에 의해 $S(v, w, z, y) = g(R(v, w)z, y)$는 $T_pM$ 위의 곡률형 함수이다.
:::

:::english
Let $(M, g)$ be a Riemannian manifold of positive dimension $m$ with Riemann curvature $R$, and let $p \in M$ and $v, w, z, y \in T_pM$. We write $g$ for $g_p$.

1. (First two slots) $R(v, w)z = -R(w, v)z$.
2. (Last two slots) $g(R(v, w)z, y) = -g(R(v, w)y, z)$. In particular $g(R(v, w)z, z) = 0$.
3. (First Bianchi identity) $R(v, w)z + R(w, z)v + R(z, v)w = 0$.
4. (Pair symmetry) $g(R(v, w)z, y) = g(R(z, y)v, w)$.
5. (Linear algebra) Let $E$ be a real vector space and let $S : E \times E \times E \times E \to \mathbb{R}$ be linear in each slot and satisfy, for all $v, w, z, y \in E$, (a) $S(v, w, z, y) = -S(w, v, z, y)$, (b) $S(v, w, z, y) = -S(v, w, y, z)$, (c) $S(v, w, z, y) + S(w, z, v, y) + S(z, v, w, y) = 0$. Such an $S$ is called a **curvature-like function** on $E$. Then the following hold.
   - (i) $S(v, w, z, y) = S(z, y, v, w)$ for all $v, w, z, y \in E$.
   - (ii) If $S(v, w, w, v) = 0$ for all $v, w \in E$, then $S = 0$.

   Sums and real multiples of curvature-like functions are curvature-like. By (1)–(3), $S(v, w, z, y) = g(R(v, w)z, y)$ is a curvature-like function on $T_pM$.
:::

## 직관

차원이 $m$인 공간에서 곡률은 좌표마다 $m^4$개의 수로 적힙니다. $m = 2$이면 벌써 $16$개입니다. 그러나 이 수들은 제멋대로가 아닙니다.

(1)은 작은 네모를 거꾸로 돌면 화살표가 반대로 틀어진다는 말입니다. (2)는 평행 운반이 길이를 지키는 데서 옵니다. 작은 네모를 한 바퀴 돈 화살표 $z$는 길이가 같아야 하므로 변하는 방향 $R(v, w)z$는 $z$에 수직입니다. 그래서 $R(v, w)$는 아주 작은 회전입니다. (3)은 레비치비타 접속의 비틀림이 없다는 것에서 나옵니다. (4)는 새로운 정보가 아니고 앞의 셋에서 따라 나오는 선형대수입니다.

이 대칭들을 모두 쓰면 $m = 2$일 때 수 하나만 남습니다. 차원이 커도 $g(R(v, w)w, v)$ 꼴의 값만 모두 알면 나머지를 계산할 수 있습니다. 이것이 (5)의 (ii)이고, 곡률을 평면마다의 수로 바꾸어 말할 수 있는 까닭입니다.

## 증명

:::idea
좌표 벡터장으로 계산하면 리 괄호가 사라진다. (2)는 함수 $g(\partial_k, \partial_l)$를 두 번 미분하는 순서를 바꾸어 얻고, (3)은 $\nabla_{\partial_i}\partial_j = \nabla_{\partial_j}\partial_i$로 여섯 항을 짝지어 지운다. 나머지는 네 자리 함수의 대칭만 쓰는 계산이다.
:::

:::hint
(5)의 (i)에서 $S(v, w, z, y)$를 (다)로 고쳐 쓰는 방법이 둘 있다. 셋째 자리까지를 돌리는 것과, 먼저 (나)를 쓴 뒤 돌리는 것이다. 둘을 더해 보라.
:::

:::hint
(5)의 (ii)에서는 $w$ 자리에 $w + z$를 넣고, 그다음 $v$ 자리에 $v + y$를 넣어 보라.
:::

:::proof
$p$를 상에 품는 국소 매개화 $\psi$를 잡고 $\partial_i = \partial_i^\psi$, $\nabla_i = \nabla_{\partial_i}$로 쓴다. 이 벡터장들의 $p$에서의 값은 $T_pM$의 기저이다. [[riemann-curvature-tensor|리만 곡률]]의 (1)에 의해 (1)–(3)의 식은 모든 자리에서 선형이므로 벡터가 이 기저의 원소일 때 증명하면 된다. $[\partial_i, \partial_j] = 0$이므로([[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 (5)) $\psi$의 상에서 $R(\partial_i, \partial_j)Z = \nabla_i\nabla_jZ - \nabla_j\nabla_iZ$이다.

**(1).** 리만 곡률의 (1)에 있다.

**(2).** 접속이 $g$와 맞으므로([[levi-civita-connection|레비치비타 접속]]의 (2)) 
$$
\begin{aligned}
&\partial_i\bigl(\partial_j(g(\partial_k, \partial_l))\bigr) \\
&= g(\nabla_i\nabla_j\partial_k, \partial_l) + g(\nabla_j\partial_k, \nabla_i\partial_l) \\
&\quad + g(\nabla_i\partial_k, \nabla_j\partial_l) + g(\partial_k, \nabla_i\nabla_j\partial_l)
\end{aligned}
$$
이다. 가운데 두 항의 합은 $i$와 $j$를 바꾸어도 같다. 리 괄호의 (4)에 의해 왼쪽도 $i$와 $j$를 바꾸어도 같다. 따라서 바꾼 것을 빼면
$$
\begin{aligned}
0 &= g(R(\partial_i, \partial_j)\partial_k, \partial_l) \\
&\quad + g(\partial_k, R(\partial_i, \partial_j)\partial_l)
\end{aligned}
$$
이다. $y = z$를 넣으면 $2g(R(v, w)z, z) = 0$이다.

**(3).** 왼쪽은
$$
\begin{aligned}
&\nabla_i\nabla_j\partial_k - \nabla_j\nabla_i\partial_k \\
&\quad + \nabla_j\nabla_k\partial_i - \nabla_k\nabla_j\partial_i \\
&\quad + \nabla_k\nabla_i\partial_j - \nabla_i\nabla_k\partial_j
\end{aligned}
$$
이고, 바깥 미분이 같은 것끼리 모으면
$$
\begin{aligned}
&\nabla_i(\nabla_j\partial_k - \nabla_k\partial_j) \\
&\quad + \nabla_j(\nabla_k\partial_i - \nabla_i\partial_k) \\
&\quad + \nabla_k(\nabla_i\partial_j - \nabla_j\partial_i)
\end{aligned}
$$
이다. 비틀림이 없고 $[\partial_i, \partial_j] = 0$이므로 $\nabla_i\partial_j = \nabla_j\partial_i$이고, 세 괄호 안은 모두 $0$이다.

**(5).** 합과 실수배가 (가)–(다)를 만족하는 것은 바로 보인다.

(i) (다)에서
$$
\begin{aligned}
&S(v, w, z, y) \\
&= -S(w, z, v, y) - S(z, v, w, y)
\end{aligned}
$$
이다. (나)를 먼저 쓰고 (다)를 쓰면
$$
\begin{aligned}
&S(v, w, z, y) = -S(v, w, y, z) \\
&= S(w, y, v, z) + S(y, v, w, z)
\end{aligned}
$$
이다. 더하면 모든 $v$, $w$, $z$, $y$에서
$$
\begin{aligned}
&2S(v, w, z, y) \\
&= -S(w, z, v, y) - S(z, v, w, y) \\
&\quad + S(w, y, v, z) + S(y, v, w, z)
\end{aligned}
$$
이다. 이 식에서 $(v, w, z, y)$를 $(z, y, v, w)$로 바꾸면
$$
\begin{aligned}
&2S(z, y, v, w) \\
&= -S(y, v, z, w) - S(v, z, y, w) \\
&\quad + S(y, w, z, v) + S(w, z, y, v)
\end{aligned}
$$
이다. (가)와 (나)에 의해 오른쪽의 네 항은 차례로 $S(y, v, w, z)$, $-S(z, v, w, y)$, $S(w, y, v, z)$, $-S(w, z, v, y)$와 같다. 따라서 두 식의 오른쪽이 같다.

(ii) $w$ 자리에 $w + z$를 넣으면 $S(v, w, z, v) + S(v, z, w, v) = 0$이다. (i)과 (가), (나)에 의해 $S(v, z, w, v) = S(w, v, v, z) = S(v, w, z, v)$이므로 모든 $v$, $w$, $z$에서
$$
S(v, w, z, v) = 0
$$
이다. 여기서 $v$ 자리에 $v + y$를 넣으면 $S(v, w, z, y) + S(y, w, z, v) = 0$이다. (i)과 (가), (나)에 의해 $S(y, w, z, v) = S(z, v, y, w) = S(v, z, w, y)$이므로
$$
S(v, w, z, y) = -S(v, z, w, y)
$$
이다. 곧 둘째와 셋째 자리를 바꾸면 부호가 바뀐다. (가)와 함께 쓰면
$$
\begin{aligned}
S(w, z, v, y) &= -S(w, v, z, y) \\
&= S(v, w, z, y)
\end{aligned}
$$
이다. 곧 처음 세 자리를 돌려도 값이 같다. 한 번 더 돌리면 $S(z, v, w, y) = S(v, w, z, y)$이므로 (다)는 $3S(v, w, z, y) = 0$이 된다.

**(4).** (1)–(3)에 의해 $S(v, w, z, y) = g(R(v, w)z, y)$는 (가)–(다)를 만족한다. (5)의 (i)이 (4)이다.
:::

## 예시와 반례

:::example[2차원에서는 수 하나]
$m = 2$이고 $b_1, b_2$가 $T_pM$의 기저라 합시다. (1)과 (2)에 의해 $g(R(b_i, b_j)b_k, b_l)$은 $i = j$이거나 $k = l$이면 $0$이고, 나머지 네 개는 $\kappa = g(R(b_1, b_2)b_2, b_1)$의 $\pm 1$배입니다. 그래서 $16$개의 수가 $\kappa$ 하나로 정해집니다.
:::

:::example[내적으로 만드는 곡률형 함수]
$E$가 내적공간이면 $S(v, w, z, y) = \langle w, z \rangle\langle v, y \rangle - \langle v, z \rangle\langle w, y \rangle$는 곡률형 함수입니다. (가)와 (나)는 바로 보이고, (다)의 여섯 항은 둘씩 지워집니다. $S(v, w, w, v) = \lVert v \rVert^2\lVert w \rVert^2 - \langle v, w \rangle^2$은 $v$와 $w$가 이루는 평행사변형의 넓이의 제곱입니다.
:::

:::counterexample[첫째 비앙키 항등식은 반대칭에서 나오지 않는다]
$E = \mathbb{R}^4$에서 $S(v, w, z, y)$를 $v$, $w$, $z$, $y$를 열로 갖는 행렬의 행렬식이라 합시다. 두 자리를 바꾸면 부호가 바뀌므로 (가)와 (나)가 성립하고, 모든 $S(v, w, w, v)$는 $0$입니다. 그러나 $S \ne 0$입니다. 처음 세 자리를 돌려도 값이 같아서 (다)의 왼쪽이 $3S$이므로, (다)가 성립하지 않기 때문입니다. (5)의 (ii)에서 (다)를 뺄 수 없습니다.
:::

:::counterexample[뒤의 두 자리를 바꾸는 대칭은 계량이 있어야 한다]
$R(v, w)z$만으로는 (2)를 말할 수 없습니다. $R(v, w)z$와 $z$가 수직이라는 것은 $g$에 대한 말입니다. 표준내적으로는 수직이 아닐 수 있습니다. $g$가 $\mathbb{R}^2$의 열린집합 위의 계량이고 $R(e_1, e_2)e_2 = \alpha e_1 + \beta e_2$이면 (2)는 $\alpha g(e_1, e_2) + \beta g(e_2, e_2) = 0$이라는 말이고, $g(e_1, e_2) \ne 0$이며 $\alpha \ne 0$이면 $\beta$는 $0$이 아닙니다.
:::

## 확인 질문

:::check[$v$, $w$, $z$ 가운데 둘이 같으면 첫째 비앙키 항등식은 새로운 말을 하는가?]
아닙니다. $z = v$이면 왼쪽은 $R(v, w)v + R(w, v)v + R(v, v)w$이고 (1)만으로 $0$입니다. 그래서 $m \le 2$이면 (3)은 (1)에서 나옵니다. 세 벡터가 일차독립일 수 있는 $m \ge 3$에서 비로소 새로운 조건입니다.
:::

:::check[$R(v, w)$를 $T_pM$에서 $T_pM$으로 가는 선형사상으로 볼 때, 정규직교 기저에 관한 행렬은 어떤 행렬인가?]
전치행렬이 자기 자신의 $-1$배인 행렬입니다. $(j, k)$ 성분이 $g(R(v, w)b_k, b_j)$이고 (2)에 의해 $j$와 $k$를 바꾸면 부호가 바뀝니다. 대각 성분은 $0$이고 대각합도 $0$입니다.
:::

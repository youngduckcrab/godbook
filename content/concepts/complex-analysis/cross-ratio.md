---
title: 교차비
title_en: Cross-Ratio
aliases: [cross ratio, 네 점의 교차비, 비조화비]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "확장된 복소평면의 네 점 가운데 어느 셋도 모두 같지는 않을 때 교차비는 확장된 복소평면의 점 하나로 정해진다. 뫼비우스 변환은 교차비를 보존하고, 앞의 세 점이 서로 다르면 교차비가 같은 네 점끼리는 뫼비우스 변환으로 옮길 수 있다. 점의 차례를 바꾸면 교차비는 정해진 식으로 바뀐다."
requires: [extended-complex-plane, moebius-transformation, projective-plane-over-a-field, three-points-determine-a-moebius-transformation]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "1.5절 Cross ratio (p.25), Proposition 1.5.1, Exercise 1.5.1"
    checked: original
    note: "교차비 (z₁, z₂; z₃, z₄) 의 차례는 이 출처의 것이다. 출처는 네 수로 식을 쓰고 'The definition makes sense when no 3 of the points coincide' 라 한 뒤, ∞ 가 들면 해당하는 인수를 지워 넓힌다. 이 항목은 동차좌표로 한 번에 정하고 (3)에서 그 네 식을 얻는다. (2)는 출처의 'the cross ratio will be 0, 1, or ∞ exactly when 2 of the points coincide' 를 어느 두 점인지까지 적은 것이다. (4)는 Proposition 1.5.1 이고 증명은 Exercise 1.5.1 로 남겨져 있다. (5)의 함수는 p.25 끝의 f(z) = (z, z₂; z₃, z₄) 이다."
  - ref: beck-first-course-complex-analysis
    loc: "Infinity and the Cross Ratio 절, source/sec_riemannspere.ptx:285–304(정의), :313–356(세 점을 0, 1, ∞ 로 보내는 변환)"
    checked: original
    note: "출처의 교차비 [z, z₁, z₂, z₃] = (z − z₁)(z₂ − z₃)/((z − z₃)(z₂ − z₁)) 은 점의 차례가 다르고, 이 항목의 기호로는 (z₁, z₃; z, z₂) 와 같다. 출처는 z₁, z₂, z₃ 이 서로 다르다고 가정하고 z = z₃ 일 때의 값을 ∞ 로 정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
확장된 복소평면 $\mathbb{P}^1(\mathbb{C})$, 함수 $\jmath(z) = [z : 1]$, 무한원점 $[1 : 0]$, 기호 $\det(v, w) = v_1w_2 - v_2w_1$은 [[extended-complex-plane|확장된 복소평면]]의 것이고, 행렬 $N \in GL_2(\mathbb{C})$가 정하는 뫼비우스 변환과 $NP$는 [[moebius-transformation|뫼비우스 변환]]의 것이다.

**교차비.** $P_1 = [v]$, $P_2 = [w]$, $P_3 = [u]$, $P_4 = [t]$가 $\mathbb{P}^1(\mathbb{C})$의 점이고 이 가운데 어느 셋도 모두 같지는 않다고 하자. 두 점이 같은 것은 허락하고, $P_1 = P_2$이면서 $P_3 = P_4$인 것처럼 두 쌍이 같은 것도 허락한다. 이때 $\mathbb{P}^1(\mathbb{C})$의 점
$$
\begin{aligned}
&(P_1, P_2; P_3, P_4) \\
&\quad = \bigl[\det(v, u)\det(w, t) : \\
&\qquad\quad \det(w, u)\det(v, t)\bigr]
\end{aligned}
$$
를 $P_1$, $P_2$, $P_3$, $P_4$의 **교차비**(cross-ratio)라 한다.

다음이 성립한다. (6)까지 $P_1$, $P_2$, $P_3$, $P_4$는 어느 셋도 모두 같지는 않은 네 점이다.

1. (잘 정의됨) 정의의 두 좌표는 함께 $0$이 되지 않고, 교차비는 대표 $v$, $w$, $u$, $t$와 무관하다. 네 점 가운데 셋이 모두 같으면 두 좌표가 모두 $0$이다.
2. (점이 겹칠 때)
   - (i) 교차비가 $\jmath(0)$인 것은 정확히 $P_1 = P_3$이거나 $P_2 = P_4$일 때이다.
   - (ii) 교차비가 $\jmath(1)$인 것은 정확히 $P_1 = P_2$이거나 $P_3 = P_4$일 때이다.
   - (iii) 교차비가 $[1 : 0]$인 것은 정확히 $P_2 = P_3$이거나 $P_1 = P_4$일 때이다.

   따라서 네 점이 서로 다른 것은 정확히 교차비가 $0$도 $1$도 아닌 복소수 $\lambda$에 대하여 $\jmath(\lambda)$일 때이다.
3. (복소수에서의 식) $z_1$, $z_2$, $z_3$, $z_4$가 복소수라 하자.
   - (i) $P_k = \jmath(z_k)$이고 $z_2 \ne z_3$, $z_1 \ne z_4$이면 교차비는 다음 수의 $\jmath$에서의 값이다.
     $$
     \frac{(z_3 - z_1)(z_4 - z_2)}{(z_3 - z_2)(z_4 - z_1)}
     $$
   - (ii) 네 점 가운데 하나만 $[1 : 0]$이고 나머지는 $P_k = \jmath(z_k)$이면, (i)의 식에서 그 점이 든 분자의 인수 하나와 분모의 인수 하나를 지운 것이 교차비를 준다. 곧 $P_1$, $P_2$, $P_3$, $P_4$가 차례로 $[1 : 0]$일 때 교차비는 각각
     $$
     \begin{gathered}
     [z_4 - z_2 : z_3 - z_2], \\
     [z_3 - z_1 : z_4 - z_1], \\
     [z_4 - z_2 : z_4 - z_1], \\
     [z_3 - z_1 : z_3 - z_2]
     \end{gathered}
     $$
     이다.
4. (뫼비우스 변환이 보존한다) $N \in GL_2(\mathbb{C})$이면
   $$
   \begin{aligned}
   &(NP_1, NP_2; NP_3, NP_4) \\
   &\quad = (P_1, P_2; P_3, P_4)
   \end{aligned}
   $$
   이다.
5. (한 점의 함수로) $P_2$, $P_3$, $P_4$가 서로 다르다고 하자. 점 $P$에서의 값이 $(P, P_2; P_3, P_4)$인 함수는 뫼비우스 변환이고, $P_2$를 $\jmath(1)$로, $P_3$을 $\jmath(0)$으로, $P_4$를 $[1 : 0]$으로 보내는 유일한 뫼비우스 변환이다.
6. (자리 바꾸기) $(P_1, P_2; P_3, P_4) = [p : q]$이면
   $$
   \begin{aligned}
   (P_2, P_1; P_3, P_4) &= [q : p], \\
   (P_1, P_2; P_4, P_3) &= [q : p], \\
   (P_1, P_3; P_2, P_4) &= [q - p : q]
   \end{aligned}
   $$
   이다. 또 $(P_3, P_4; P_1, P_2)$, $(P_2, P_1; P_4, P_3)$, $(P_4, P_3; P_2, P_1)$은 모두 $(P_1, P_2; P_3, P_4)$와 같다. 특히 네 점이 서로 다르고 교차비가 $\jmath(\lambda)$이면, 네 점의 차례를 바꾸어 얻는 교차비는
   $$
   \begin{gathered}
   \lambda, \quad \frac{1}{\lambda}, \quad 1 - \lambda, \\
   \frac{1}{1 - \lambda}, \quad \frac{\lambda - 1}{\lambda}, \quad \frac{\lambda}{\lambda - 1}
   \end{gathered}
   $$
   를 $\jmath$로 옮긴 것이고, 여섯 수는 모두 나온다.
7. (네 점을 네 점으로) $P_1$, $P_2$, $P_3$이 서로 다르고 $Q_1$, $Q_2$, $Q_3$도 서로 다르며 $P_4$, $Q_4$는 아무 점이라 하자. $NP_k = Q_k$($k = 1, 2, 3, 4$)인 $N \in GL_2(\mathbb{C})$가 있는 것은 정확히 $(P_1, P_2; P_3, P_4) = (Q_1, Q_2; Q_3, Q_4)$일 때이다.
:::

:::english
The extended complex plane $\mathbb{P}^1(\mathbb{C})$, the function $\jmath(z) = [z : 1]$, the point at infinity $[1 : 0]$ and the notation $\det(v, w) = v_1w_2 - v_2w_1$ are those of the entry on the extended complex plane; the Möbius transformation determined by a matrix $N \in GL_2(\mathbb{C})$ and $NP$ are those of the entry on Möbius transformations.

**Cross-ratio.** Let $P_1 = [v]$, $P_2 = [w]$, $P_3 = [u]$, $P_4 = [t]$ be points of $\mathbb{P}^1(\mathbb{C})$ no three of which are all equal. Two of them may be equal, and there may be two equal pairs, such as $P_1 = P_2$ together with $P_3 = P_4$. The point
$$
\begin{aligned}
&(P_1, P_2; P_3, P_4) \\
&\quad = \bigl[\det(v, u)\det(w, t) : \\
&\qquad\quad \det(w, u)\det(v, t)\bigr]
\end{aligned}
$$
of $\mathbb{P}^1(\mathbb{C})$ is called the **cross-ratio** of $P_1$, $P_2$, $P_3$, $P_4$.

The following hold. Up to (6), $P_1$, $P_2$, $P_3$, $P_4$ are four points no three of which are all equal.

1. (Well defined) The two coordinates in the definition are not both $0$, and the cross-ratio does not depend on the representatives $v$, $w$, $u$, $t$. If three of four points are all equal, both coordinates are $0$.
2. (Coinciding points)
   - (i) The cross-ratio is $\jmath(0)$ exactly when $P_1 = P_3$ or $P_2 = P_4$.
   - (ii) The cross-ratio is $\jmath(1)$ exactly when $P_1 = P_2$ or $P_3 = P_4$.
   - (iii) The cross-ratio is $[1 : 0]$ exactly when $P_2 = P_3$ or $P_1 = P_4$.

   Hence the four points are distinct exactly when the cross-ratio is $\jmath(\lambda)$ for a complex number $\lambda$ that is neither $0$ nor $1$.
3. (Formulas for complex numbers) Let $z_1$, $z_2$, $z_3$, $z_4$ be complex numbers.
   - (i) If $P_k = \jmath(z_k)$ and $z_2 \ne z_3$, $z_1 \ne z_4$, the cross-ratio is the value of $\jmath$ at the number
     $$
     \frac{(z_3 - z_1)(z_4 - z_2)}{(z_3 - z_2)(z_4 - z_1)}.
     $$
   - (ii) If exactly one of the four points is $[1 : 0]$ and the others are $P_k = \jmath(z_k)$, the cross-ratio is obtained by deleting in the formula of (i) the one factor of the numerator and the one factor of the denominator that contain this point. That is, when $P_1$, $P_2$, $P_3$, $P_4$ respectively is $[1 : 0]$, the cross-ratio is
     $$
     \begin{gathered}
     [z_4 - z_2 : z_3 - z_2], \\
     [z_3 - z_1 : z_4 - z_1], \\
     [z_4 - z_2 : z_4 - z_1], \\
     [z_3 - z_1 : z_3 - z_2].
     \end{gathered}
     $$
4. (Möbius transformations preserve it) If $N \in GL_2(\mathbb{C})$, then
   $$
   \begin{aligned}
   &(NP_1, NP_2; NP_3, NP_4) \\
   &\quad = (P_1, P_2; P_3, P_4).
   \end{aligned}
   $$
5. (As a function of one point) Let $P_2$, $P_3$, $P_4$ be distinct. The function whose value at a point $P$ is $(P, P_2; P_3, P_4)$ is a Möbius transformation, and it is the unique Möbius transformation sending $P_2$ to $\jmath(1)$, $P_3$ to $\jmath(0)$ and $P_4$ to $[1 : 0]$.
6. (Permuting the points) If $(P_1, P_2; P_3, P_4) = [p : q]$, then
   $$
   \begin{aligned}
   (P_2, P_1; P_3, P_4) &= [q : p], \\
   (P_1, P_2; P_4, P_3) &= [q : p], \\
   (P_1, P_3; P_2, P_4) &= [q - p : q].
   \end{aligned}
   $$
   Moreover $(P_3, P_4; P_1, P_2)$, $(P_2, P_1; P_4, P_3)$ and $(P_4, P_3; P_2, P_1)$ are all equal to $(P_1, P_2; P_3, P_4)$. In particular, if the four points are distinct and the cross-ratio is $\jmath(\lambda)$, the cross-ratios obtained by permuting the four points are the values of $\jmath$ at
   $$
   \begin{gathered}
   \lambda, \quad \frac{1}{\lambda}, \quad 1 - \lambda, \\
   \frac{1}{1 - \lambda}, \quad \frac{\lambda - 1}{\lambda}, \quad \frac{\lambda}{\lambda - 1},
   \end{gathered}
   $$
   and all six numbers occur.
7. (Four points to four points) Let $P_1$, $P_2$, $P_3$ be distinct, $Q_1$, $Q_2$, $Q_3$ be distinct, and $P_4$, $Q_4$ be any points. There is $N \in GL_2(\mathbb{C})$ with $NP_k = Q_k$ ($k = 1, 2, 3, 4$) exactly when $(P_1, P_2; P_3, P_4) = (Q_1, Q_2; Q_3, Q_4)$.
:::

## 직관

서로 다른 세 점은 뫼비우스 변환으로 어떤 서로 다른 세 점으로도 보낼 수 있습니다. 그러니 세 점에는 변환이 지켜 주는 정보가 없습니다. 네 번째 점이 있으면 다릅니다. 세 점을 기준이 되는 $1$, $0$, 무한원점으로 보내고 나면 변환이 정해지고, 넷째 점이 가는 자리는 더 바꿀 수 없습니다. 그 자리가 교차비입니다. (5)가 이 말입니다.

식은 차의 비를 다시 비로 나눈 것입니다. 평행이동은 차를 바꾸지 않고, 상수를 곱하면 분자와 분모에 같은 수가 붙습니다. 역수를 취하면 차 $z - w$가 $(w - z)/(zw)$가 되는데, 네 점이 분자와 분모에 한 번씩 나오므로 붙는 인수가 모두 지워집니다. 한 번만 나눈 비 $(z_3 - z_1)/(z_3 - z_2)$는 역수에서 지켜지지 않습니다.

네 점의 차례를 바꾸는 방법은 스물넷이지만 값은 많아야 여섯 가지입니다. 넷씩 같은 값을 주기 때문입니다.

## 증명

:::idea
모든 것을 $\det$의 셈으로 바꾼다. $N$을 곱하면 네 $\det$에 모두 $\det N$이 붙는다. $1 - \lambda$는 네 벡터에 대한 항등식
$$
\begin{aligned}
&\det(v, u)\det(w, t) \\
&\qquad - \det(w, u)\det(v, t) \\
&\quad = \det(v, w)\det(u, t)
\end{aligned}
$$
에서 나온다.
:::

:::hint
(5)에서 $u$와 $t$를 고정하면 두 좌표 $\det(v, u)\det(w, t)$와 $\det(w, u)\det(v, t)$는 $v$의 일차식이다. 그래서 $v$에 행렬을 곱한 것으로 쓸 수 있다.
:::

:::proof
$p = \det(v, u)\det(w, t)$, $q = \det(w, u)\det(v, t)$로 두자. [[projective-plane-over-a-field|체 위의 사영평면]]의 (1)의 (ii)에 의해 두 점이 같은 것은 정확히 대표의 $\det$가 $0$일 때이다.

**(1)** $p = 0$인 것은 정확히 $P_1 = P_3$이거나 $P_2 = P_4$일 때이고, $q = 0$인 것은 정확히 $P_2 = P_3$이거나 $P_1 = P_4$일 때이다. $p = q = 0$이면 네 경우가 있다. $P_1 = P_3$이고 $P_2 = P_3$이면 $P_1$, $P_2$, $P_3$이 같다. $P_1 = P_3$이고 $P_1 = P_4$이면 $P_1$, $P_3$, $P_4$가 같다. $P_2 = P_4$이고 $P_2 = P_3$이면 $P_2$, $P_3$, $P_4$가 같다. $P_2 = P_4$이고 $P_1 = P_4$이면 $P_1$, $P_2$, $P_4$가 같다. 모두 가정과 어긋난다. 거꾸로 셋이 모두 같으면 이 네 경우 가운데 하나이므로 $p = q = 0$이다. 대표 하나를 $c \ne 0$배 하면 $p$와 $q$가 모두 $c$배가 되므로 교차비는 대표와 무관하다.

**(2)** (i)과 (iii)은 $p = 0$, $q = 0$의 조건이다. (ii) 양변을 전개하면
$$
p - q = \det(v, w)\det(u, t)
$$
이다. 이것을 (가)라 하자. $[p : q] = [1 : 1]$인 것은 정확히 $p = q$일 때이므로 (ii)가 나온다. 네 점이 서로 다른 것은 (i)–(iii)의 여섯 등식이 모두 성립하지 않는 것이다.

**(3)** $\det((z, 1), (w, 1)) = z - w$이므로 (i)의 조건에서 $q = (z_2 - z_3)(z_1 - z_4) \ne 0$이고 $p/q$가 진술의 식이다. (ii) $\det((1, 0), (z, 1)) = 1$이고 $\det((z, 1), (1, 0)) = -1$이다. $P_1 = [1 : 0]$이면 $[p : q] = [z_2 - z_4 : z_2 - z_3]$, $P_2 = [1 : 0]$이면 $[z_1 - z_3 : z_1 - z_4]$, $P_3 = [1 : 0]$이면 $[-(z_2 - z_4) : -(z_1 - z_4)]$, $P_4 = [1 : 0]$이면 $[-(z_1 - z_3) : -(z_2 - z_3)]$이고, 두 좌표에 $-1$을 곱하거나 그대로 두면 진술의 식이다.

**(4)** 뫼비우스 변환의 (7)의 (i)에 의해 $\det(Nv, Nu) = \det N \cdot \det(v, u)$이고 나머지도 같다. 따라서 $p$와 $q$는 모두 $(\det N)^2$배가 된다. 뫼비우스 변환은 단사이므로 $NP_k$ 가운데 어느 셋도 모두 같지는 않다.

**(5)** 아무 점 $P = [v]$에서도 $P$, $P_2$, $P_3$, $P_4$ 가운데 셋이 모두 같지는 않다. 따라서 교차비가 정해진다. 행렬
$$
K = \begin{pmatrix} \det(w, t)\,u_2 & -\det(w, t)\,u_1 \\ \det(w, u)\,t_2 & -\det(w, u)\,t_1 \end{pmatrix}
$$
에 대하여 $Kv = (p, q)$이다($K$는 이 증명 안의 이름이다). $\det K = \det(w, t)\det(w, u)(u_1t_2 - u_2t_1) = \det(w, t)\det(w, u)\det(u, t) \ne 0$이므로 이 함수는 $K$가 정하는 뫼비우스 변환이다. (2)에 의해 $P = P_2$, $P_3$, $P_4$에서의 값은 차례로 $\jmath(1)$, $\jmath(0)$, $[1 : 0]$이고, 유일성은 [[three-points-determine-a-moebius-transformation|세 점의 값이 뫼비우스 변환을 정한다]]의 (2)이다.

**(6)** $\det(v, w) = -\det(w, v)$를 되풀이해 쓴다. $v$와 $w$를 바꾸면 $p$와 $q$가 바뀐다. $u$와 $t$를 바꾸어도 그렇다. $w$와 $u$를 바꾸면 두 좌표는 $\det(v, w)\det(u, t) = p - q$와 $\det(u, w)\det(v, t) = -q$이므로 교차비는 $[q - p : q]$이다. $v$와 $w$, $u$와 $t$를 함께 바꾸면 두 번 뒤집혀 그대로이다. $v$와 $u$, $w$와 $t$를 함께 바꾸면 $p$는 $\det(u, v)\det(t, w) = p$이고 $q$는 $\det(t, v)\det(u, w) = q$이다. $(P_4, P_3; P_2, P_1)$은 이 두 바꿈을 이어서 한 것이다.

네 점이 서로 다르고 교차비가 $\jmath(\lambda)$라 하자. 앞의 문장에 의해, 네 점을 아무 차례로 놓아도 $P_1$이 첫째 자리에 있고 교차비가 같은 차례가 있다. 그러므로 $P_2$, $P_3$, $P_4$의 여섯 차례만 보면 된다. $(P_1, P_2; P_3, P_4)$와 $(P_1, P_2; P_4, P_3)$은 $\lambda$와 $1/\lambda$를 준다. 두 차례에서 가운데의 두 자리를 바꾸면 $(P_1, P_3; P_2, P_4)$는 $1 - \lambda$를, $(P_1, P_4; P_2, P_3)$은 $1 - 1/\lambda = (\lambda - 1)/\lambda$를 준다. 이 둘의 마지막 두 자리를 바꾸면 $(P_1, P_3; P_4, P_2)$는 $1/(1 - \lambda)$를, $(P_1, P_4; P_3, P_2)$는 $\lambda/(\lambda - 1)$을 준다.

**(7)** 그런 $N$이 있으면 (4)에 의해 두 교차비가 같다. 거꾸로 두 교차비가 같다고 하자. 세 점의 값이 뫼비우스 변환을 정한다의 (2)에 의해 $k = 1, 2, 3$에서 $NP_k = Q_k$인 $N$이 있다. (4)와 가정에 의해 $(Q_1, Q_2; Q_3, NP_4) = (Q_1, Q_2; Q_3, Q_4)$이다. (6)에 의해 이것은 $(NP_4, Q_3; Q_2, Q_1) = (Q_4, Q_3; Q_2, Q_1)$과 같고, (5)의 함수는 단사이므로 $NP_4 = Q_4$이다.
:::

## 예시와 반례

:::example[네 점의 교차비 셈하기]
$1$, $i$, $-1$, $-i$를 차례로 놓으면 (3)의 식은
$$
\begin{aligned}
&\frac{(-1 - 1)(-i - i)}{(-1 - i)(-i - 1)} \\
&\quad = \frac{4i}{(1 + i)^2} = 2
\end{aligned}
$$
입니다. $0$, $1$, $i$, $2$에서는 $i \cdot 1/((i - 1) \cdot 2) = (1 - i)/4$이고 실수가 아닙니다.
:::

:::example[값이 세 가지뿐인 경우]
$\lambda = 2$이면 (6)의 여섯 수는 $2$, $1/2$, $-1$, $-1$, $1/2$, $2$입니다. 식은 여섯이지만 서로 다른 값은 셋입니다. 앞 예의 네 점 $1$, $i$, $-1$, $-i$가 그렇습니다. "여섯 수가 모두 나온다"는 여섯 식이 모두 나온다는 말이고, 값이 서로 다르다는 말이 아닙니다.
:::

:::counterexample[교차비가 같아도 옮길 수 없는 네 점]
$P_1 = P_2 = \jmath(0)$, $P_3 = \jmath(1)$, $P_4 = [1 : 0]$이면 (2)의 (ii)에 의해 교차비는 $\jmath(1)$입니다. $Q_1 = \jmath(0)$, $Q_2 = \jmath(1)$, $Q_3 = Q_4 = [1 : 0]$이어도 교차비는 $\jmath(1)$입니다. 그러나 같은 점 $P_1 = P_2$를 서로 다른 $Q_1$, $Q_2$로 보내는 함수는 없습니다. (7)의 "서로 다르다"는 가정이 필요합니다.
:::

:::counterexample[단순한 비는 지켜지지 않는다]
$z_1 = 1$, $z_2 = 2$, $z_3 = 4$에서 $(z_3 - z_1)/(z_3 - z_2) = 3/2$입니다. 역수로 보내면 $1$, $1/2$, $1/4$이고 같은 비는 $(-3/4)/(-1/4) = 3$입니다. 일차함수 $\alpha z + \beta$($\alpha \ne 0$)는 이 비를 지키지만 뫼비우스 변환은 그렇지 않습니다.
:::

:::remark[점의 차례]
교차비의 점의 차례는 책마다 다릅니다. $z_1$, $z_2$, $z_3$을 $0$, $1$, 무한원점으로 보내는 값 $(z - z_1)(z_2 - z_3)/((z - z_3)(z_2 - z_1))$을 $[z, z_1, z_2, z_3]$으로 쓰는 책도 있습니다. $P$와 $P_k$를 이 수들의 $\jmath$에서의 값이라 하면 여기의 기호로는 $(P_1, P_3; P, P_2)$입니다.
:::

## 확인 질문

:::check[$(P, \jmath(1); \jmath(0), [1 : 0])$은 무엇입니까?]
$P$ 자신입니다. (5)에 의해 이 함수는 $\jmath(1)$, $\jmath(0)$, $[1 : 0]$을 고정하는 뫼비우스 변환이므로 항등함수입니다. (3)의 (ii)의 넷째 식에 $z_2 = 1$, $z_3 = 0$을 넣어도 $[-z_1 : -1] = \jmath(z_1)$입니다.
:::

:::check[$P_1 = P_2 = P_3$이면 왜 교차비를 정하지 않습니까?]
두 좌표가 모두 $0$이 되어 $\mathbb{P}^1(\mathbb{C})$의 점을 주지 않기 때문입니다. 반면 $P_1 = P_2$이고 $P_3 = P_4$이면서 두 점이 서로 다르면 두 좌표는 같고 $0$이 아니어서 교차비는 $\jmath(1)$입니다.
:::

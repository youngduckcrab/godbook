---
title: 세 점의 값이 뫼비우스 변환을 정한다
title_en: Three Points Determine a Möbius Transformation
aliases: [뫼비우스 변환의 세 점 정리, sharp 3-transitivity, 세 점을 고정하는 뫼비우스 변환]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "확장된 복소평면의 서로 다른 세 점을 서로 다른 세 점으로 차례로 보내는 뫼비우스 변환은 정확히 하나 있다. 그래서 세 점을 고정하는 뫼비우스 변환은 항등함수뿐이다. 두 점만 정하면 변환이 하나로 정해지지 않는다."
requires: [extended-complex-plane, moebius-transformation, projective-plane-over-a-field]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Infinity and the Cross Ratio 절, source/sec_riemannspere.ptx:313–356(세 점을 0, 1, ∞ 로 보내는 변환과 유일성), :365–383(따름정리); 연습문제 source/exercises-chap3.ptx:257–307, :368–397"
    checked: original
    note: "(2)는 :365–383 의 따름정리이다. 출처는 교차비로 정한 두 함수의 합성으로 존재를 보이고, 0, 1, ∞ 를 고정하는 변환이 항등함수라는 계산으로 유일성을 보인다. 이 항목은 (1)에서 행렬을 직접 쓰고, 유일성은 앞 항목에서 가져온다. 연습문제 :257–307 과 :368–397 의 처음 두 물음(:374–387)은 세 점의 값을 주고 변환을 구하게 하며, 예시 '세 값으로 변환 구하기'와 같은 종류의 계산이다. :368–397 의 첫 물음(0 → 1, 1 → ∞, ∞ → 0)의 답은 1/(1 − z) 이고 예시 '세 점을 자기들끼리 바꾸는 여섯 변환'에 있다."
  - ref: lebl-guide-complex-analysis
    loc: "1.5절 Cross ratio (p.25), Exercise 1.5.3"
    checked: original
    note: "Exercise 1.5.3 은 서로 다른 세 점의 두 벌이 주어졌을 때 차례로 보내는 변환을 식으로 찾게 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
확장된 복소평면 $\mathbb{P}^1(\mathbb{C})$와 함수 $\jmath(z) = [z : 1]$, 기호 $\det(v, w) = v_1w_2 - v_2w_1$은 [[extended-complex-plane|확장된 복소평면]]의 것이고, 행렬 $N \in GL_2(\mathbb{C})$가 정하는 뫼비우스 변환과 $NP = [Nv]$는 [[moebius-transformation|뫼비우스 변환]]의 것이다. $\mathbb{P}^1(\mathbb{C})$의 점 $[1 : 0]$, $[0 : 1] = \jmath(0)$, $[1 : 1] = \jmath(1)$은 서로 다르다.

다음이 성립한다.

1. (정해진 세 점에서) $P_1 = [v]$, $P_2 = [w]$, $P_3 = [u]$가 $\mathbb{P}^1(\mathbb{C})$의 서로 다른 점이면, 첫째 열이 $\det(u, w)\,v$이고 둘째 열이 $\det(v, u)\,w$인 행렬 $N$은 $GL_2(\mathbb{C})$에 속하고
   $$
   \begin{aligned}
   N[1 : 0] &= P_1, \\
   N[0 : 1] &= P_2, \\
   N[1 : 1] &= P_3
   \end{aligned}
   $$
   이다.
2. (세 점 정리) $P_1$, $P_2$, $P_3$이 서로 다른 점이고 $Q_1$, $Q_2$, $Q_3$도 서로 다른 점이면, $P_1$을 $Q_1$로, $P_2$를 $Q_2$로, $P_3$을 $Q_3$으로 보내는 뫼비우스 변환이 정확히 하나 있다.
3. (세 점을 고정하면 항등함수) 서로 다른 세 점을 고정하는 뫼비우스 변환은 항등함수이다. 두 뫼비우스 변환의 값이 서로 다른 세 점에서 같으면 두 변환은 같다.
4. (두 점을 고정하는 변환) $[1 : 0]$과 $[0 : 1]$을 고정하는 뫼비우스 변환은 $0$이 아닌 복소수 $\alpha$에 대하여 $\begin{pmatrix} \alpha & 0 \\ 0 & 1 \end{pmatrix}$이 정하는 것이 전부이다. 이 변환은 모든 복소수 $z$에서 $\jmath(z)$를 $\jmath(\alpha z)$로 보내고, $\alpha$는 변환으로 정해진다. 서로 다른 두 점 $P_1$, $P_2$와 서로 다른 두 점 $Q_1$, $Q_2$에 대하여 $P_1$을 $Q_1$로, $P_2$를 $Q_2$로 보내는 뫼비우스 변환은 무한히 많다.
:::

:::english
The extended complex plane $\mathbb{P}^1(\mathbb{C})$, the function $\jmath(z) = [z : 1]$ and the notation $\det(v, w) = v_1w_2 - v_2w_1$ are those of the entry on the extended complex plane; the Möbius transformation determined by a matrix $N \in GL_2(\mathbb{C})$ and $NP = [Nv]$ are those of the entry on Möbius transformations. The points $[1 : 0]$, $[0 : 1] = \jmath(0)$, $[1 : 1] = \jmath(1)$ of $\mathbb{P}^1(\mathbb{C})$ are distinct.

The following hold.

1. (From the three standard points) If $P_1 = [v]$, $P_2 = [w]$, $P_3 = [u]$ are distinct points of $\mathbb{P}^1(\mathbb{C})$, then the matrix $N$ with first column $\det(u, w)\,v$ and second column $\det(v, u)\,w$ belongs to $GL_2(\mathbb{C})$ and
   $$
   \begin{aligned}
   N[1 : 0] &= P_1, \\
   N[0 : 1] &= P_2, \\
   N[1 : 1] &= P_3.
   \end{aligned}
   $$
2. (Three-point theorem) If $P_1$, $P_2$, $P_3$ are distinct points and $Q_1$, $Q_2$, $Q_3$ are distinct points, there is exactly one Möbius transformation sending $P_1$ to $Q_1$, $P_2$ to $Q_2$ and $P_3$ to $Q_3$.
3. (Fixing three points) A Möbius transformation fixing three distinct points is the identity function. If two Möbius transformations have the same values at three distinct points, they are equal.
4. (Transformations fixing two points) The Möbius transformations fixing $[1 : 0]$ and $[0 : 1]$ are exactly those determined by $\begin{pmatrix} \alpha & 0 \\ 0 & 1 \end{pmatrix}$ for nonzero complex numbers $\alpha$. This transformation sends $\jmath(z)$ to $\jmath(\alpha z)$ for every complex number $z$, and $\alpha$ is determined by the transformation. For two distinct points $P_1$, $P_2$ and two distinct points $Q_1$, $Q_2$ there are infinitely many Möbius transformations sending $P_1$ to $Q_1$ and $P_2$ to $Q_2$.
:::

## 직관

행렬의 성분은 넷이지만 상수배는 변환에 드러나지 않으므로, 자유롭게 정할 수 있는 것은 셋입니다. 한 점의 행선지를 정할 때마다 하나씩 쓰면 세 점에서 다 씁니다. 이 셈이 짐작이라면 정리는 그 짐작이 예외 없이 맞다고 말합니다.

증명의 요령은 기준이 되는 세 점 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$을 거쳐 가는 것입니다. 행렬의 두 열은 앞의 두 점의 행선지이고, 두 열의 합은 셋째 점의 행선지입니다. 두 열의 방향은 정해졌으므로 남은 일은 합이 원하는 방향이 되게 길이를 맞추는 것뿐입니다.

이 정리가 있으면 서로 다른 세 점에 관한 물음은 편한 세 점으로 옮겨 놓고 풀 수 있습니다.

## 증명

:::idea
$\mathbb{C}^2$의 세 벡터는 언제나 $\det(u, w)\,v + \det(v, u)\,w = \det(v, w)\,u$를 만족한다. 그래서 (1)의 행렬이 나온다. 유일성은 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$에서의 값이 변환을 정한다는 것에서 온다.
:::

:::hint
$P$들에 대한 (1)의 행렬을 $A$, $Q$들에 대한 것을 $B$라 하면 $BA^{-1}$이 (2)의 변환을 정한다.
:::

:::proof
**(1)** 첫째 좌표를 셈하면
$$
\begin{aligned}
&(u_1w_2 - u_2w_1)v_1 + (v_1u_2 - v_2u_1)w_1 \\
&\quad = u_1(v_1w_2 - v_2w_1)
\end{aligned}
$$
이고, 둘째 좌표는
$$
\begin{aligned}
&(u_1w_2 - u_2w_1)v_2 + (v_1u_2 - v_2u_1)w_2 \\
&\quad = u_2(v_1w_2 - v_2w_1)
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\det(u, w)\,v + \det(v, u)\,w \\
&\quad = \det(v, w)\,u
\end{aligned}
$$
이다. 세 점이 서로 다르므로 [[projective-plane-over-a-field|체 위의 사영평면]]의 (1)의 (ii)에 의해 세 수 $\det(u, w)$, $\det(v, u)$, $\det(v, w)$는 모두 $0$이 아니다. $\det N = \det(u, w)\det(v, u)\det(v, w) \ne 0$이므로 $N \in GL_2(\mathbb{C})$이다. $N(1, 0)$과 $N(0, 1)$은 $N$의 두 열이고 $N(1, 1)$은 두 열의 합이다. 각각 $v$, $w$, $u$의 $0$이 아닌 상수배이므로 세 등식이 성립한다.

**(2)** $P_1$, $P_2$, $P_3$에 (1)을 써서 얻은 행렬을 $A$, $Q_1$, $Q_2$, $Q_3$에 써서 얻은 행렬을 $B$라 하자. 뫼비우스 변환의 (2)에 의해 $BA^{-1}$이 정하는 변환은 $P_k$를 $Q_k$로 보낸다. $M$이 정하는 변환도 그렇다고 하자. $MA$와 $B$는 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$에서 같은 값을 주므로, 뫼비우스 변환의 (3)에 의해 $MA = \lambda B$인 복소수 $\lambda \ne 0$이 있다. 따라서 $M = \lambda BA^{-1}$이고 두 변환은 같다.

**(3)** (2)에서 $Q_k = P_k$로 두면 첫 문장이다. 항등함수도 뫼비우스 변환이기 때문이다. 둘째 문장은 $Q_k$를 두 변환의 공통된 값으로 두면 된다. 변환이 단사이므로 $Q_1$, $Q_2$, $Q_3$은 서로 다르다.

**(4)** $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이 정하는 변환이 두 점을 고정하면 $N(1, 0) = (a, c)$에서 $c = 0$이고 $N(0, 1) = (b, d)$에서 $b = 0$이다. $\det N = ad \ne 0$이므로 $\alpha = a/d$로 두면 $N$은 진술의 행렬의 $d$배이다. 거꾸로 진술의 행렬은 두 점을 고정한다. $\jmath(z)$의 상은 $[\alpha z : 1] = \jmath(\alpha z)$이고, $\jmath(1)$의 상이 $\jmath(\alpha)$이므로 $\alpha$는 변환으로 정해진다.

$P_1$, $P_2$와 다른 점 $P_3$을 하나 잡자. $\mathbb{P}^1(\mathbb{C})$에는 무한히 많은 점이 있으므로 $P_3$도 있고, $Q_1$, $Q_2$와 다른 점 $Q$도 무한히 많다. (2)에 의해 그런 $Q$마다 $P_1$, $P_2$, $P_3$을 차례로 $Q_1$, $Q_2$, $Q$로 보내는 변환이 하나 있고, $Q$가 다르면 $P_3$에서의 값이 달라 변환도 다르다.
:::

## 예시와 반례

:::example[세 값으로 변환 구하기]
$\jmath(0)$을 $\jmath(1)$로, $\jmath(1)$을 $\jmath(2)$로, $[1 : 0]$을 $\jmath(3)$으로 보내는 변환을 구해 봅시다. $[1 : 0]$이 $\jmath(3)$으로 가므로 식은 $(3z + b)/(z + d)$ 꼴이고, $z = 0$에서 $b = d$입니다. $z = 1$에서 $3 + d = 2(1 + d)$이므로 $d = 1$입니다. 답은 $(3z + 1)/(z + 1)$이고 행렬식은 $2$입니다. (2)에 의해 다른 답은 없습니다.
:::

:::example[세 점을 자기들끼리 바꾸는 여섯 변환]
세 점 $\jmath(0)$, $\jmath(1)$, $[1 : 0]$의 집합을 자기 자신으로 보내는 뫼비우스 변환은 (2)에 의해 세 점을 늘어놓는 방법마다 하나, 모두 여섯 개입니다. 식으로 쓰면
$$
\begin{gathered}
z, \quad 1 - z, \quad \frac{1}{z}, \\
\frac{1}{1 - z}, \quad \frac{z - 1}{z}, \quad \frac{z}{z - 1}
\end{gathered}
$$
입니다. 예를 들어 $1/(1 - z)$은 $0$을 $1$로, $1$을 무한원점으로, 무한원점을 $0$으로 돌립니다.
:::

:::counterexample[네 점을 마음대로 보낼 수는 없다]
$\jmath(0)$, $\jmath(1)$, $[1 : 0]$을 고정하면서 $\jmath(2)$를 $\jmath(3)$으로 보내는 뫼비우스 변환은 없습니다. 세 점을 고정하면 (3)에 의해 항등함수이기 때문입니다. 네 점을 네 점으로 보낼 수 있으려면 점들이 조건을 하나 더 만족해야 합니다.
:::

:::counterexample[겹친 점]
$P_1 = P_2$인데 $Q_1 \ne Q_2$이면 함수가 한 점에서 두 값을 가질 수 없으므로 변환이 없습니다. $P_1 \ne P_2$인데 $Q_1 = Q_2$이면 단사인 함수로는 보낼 수 없습니다. 그래서 (2)에서는 양쪽 모두 서로 다른 세 점을 가정합니다.
:::

## 확인 질문

:::check[복소수의 일차함수 $\alpha z + \beta$($\alpha \ne 0$)는 몇 점에서의 값으로 정해집니까?]
두 점입니다. 일차함수에 해당하는 뫼비우스 변환은 $[1 : 0]$을 고정하므로 셋 가운데 한 점의 값은 이미 정해져 있습니다. 서로 다른 두 복소수에서의 값을 더 알면 (3)에 의해 하나로 정해집니다.
:::

:::check[$\jmath(1)$과 $\jmath(-1)$을 맞바꾸고 $\jmath(0)$을 고정하는 뫼비우스 변환은 무엇입니까?]
$\jmath(z)$를 $\jmath(-z)$로 보내는 변환이 그렇게 합니다. 세 점의 행선지가 모두 정해졌으므로 (2)에 의해 이것 하나뿐입니다. $\jmath(0)$에 대한 조건을 빼면 $1/z$의 부호를 바꾼 $-1/z$도 두 점을 맞바꿉니다.
:::

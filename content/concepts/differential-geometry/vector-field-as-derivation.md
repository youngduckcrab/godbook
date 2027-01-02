---
title: 도함수로 본 벡터장과 리 괄호
title_en: "Vector Fields as Derivations and the Lie Bracket"
aliases: ["추상 다양체 위의 벡터장", "벡터장의 리 괄호", "관련된 벡터장", "벡터장의 밀기", "vector field on a manifold", "Lie bracket of vector fields", "F-related vector fields", "pushforward of a vector field"]
kind: theorem
field: differential-geometry
msc: ["58A05", "17B66"]
level: grad
summary: "다양체 위의 매끄러운 벡터장이 매끄러운 함수의 대수의 도함수와 같은 것임을 증명하고, 두 도함수의 교환자로 리 괄호를 정의한다. 사상으로 이어진 벡터장의 괄호가 이어진다는 것과, 부분다양체에 접하는 벡터장의 괄호가 접한다는 것을 얻는다."
requires: [tangent-space-as-derivations, differential-and-curves, tangent-bundle-of-an-abstract-manifold, smooth-map-between-abstract-manifolds, smooth-partition-of-unity-on-a-manifold, constant-rank-theorem, submanifold-of-an-abstract-manifold, embedded-and-abstract-manifolds-agree, lie-bracket-on-a-manifold, abstract-smooth-manifold]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Vector fields, 4-vectorfields.tex:5–205; Lie brackets, 4-vectorfields.tex:211–350"
    checked: original
    note: "벡터장의 정의 9행, 도함수와의 대응 193–205행, 괄호의 정의 237–239행, F-관련 298–304행과 그 괄호 310–350행이다. (2)의 대응은 출처의 증명과 같다. 괄호의 성질은 245–262행, 좌표로 쓴 식은 266–272행이며 증명은 연습문제이다. 범프 함수로 벡터장을 만드는 것은 (5)와 139–144행의 연습문제에 함께 쓰인다. 부분다양체에 접하는 두 벡터장의 괄호가 접한다는 것은 appendices.tex:66–68 에서 다른 책을 인용해 쓰며, 잠김에 관한 (4)의 (iii)이 이에 해당한다. 예시 '교환하지 않는 두 벡터장'의 끝에 적은, 괄호가 점에서의 값만으로 정해지지 않는다는 말은 241–243행에 있다. F-관련인 벡터장이 없을 수 있다는 것은 308행에 있고 반례 '미분동형이 아니면 밀기가 없을 수 있다'가 그런 예이다."
  - ref: chua-differential-geometry
    loc: "Vector fields, dg.tex:855–1018"
    checked: original
    note: "F-관련의 정의 930–943행, 도함수와의 대응 959–990행, 괄호 1001–1004행이다. (2)의 증명에서 벡터장이 매끄러움을 범프 함수를 곱한 좌표로 확인하는 것이 같다. 반례 '미분동형이 아니면 밀기가 없을 수 있다'의 까닭은 927행에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
접벡터와 좌표 접벡터는 [[tangent-space-as-derivations|도함수로 정의한 접공간]], 단면과 그 매끄러움은 [[tangent-bundle-of-an-abstract-manifold|접다발]], 미분 $d_pF$는 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 것이다. $M$, $N$은 차원이 $m$, $n$인 다양체이다.

**벡터장.** $M$ 위의 접다발 $TM$의 매끄러운 단면을 $M$ 위의 **매끄러운 벡터장**(smooth vector field)이라 하고, 그 전체의 집합을 $\mathfrak{X}(M)$으로 쓴다. $X \in \mathfrak{X}(M)$의 $p$에서의 접벡터를 $X_p \in T_pM$으로 쓴다. $\{p \in M : X_p \ne 0\}$의 폐포를 $X$의 **받침** $\operatorname{supp} X$라 한다. $f \in C^\infty(M)$에 대하여 $p$에서의 값이 $f(p)X_p$인 벡터장을 $fX$로, 함수
$$
(Xf)(p) = X_p(f)
$$
를 $Xf$로 쓴다. $O \subseteq M$이 열린집합이면 $X|_O \in \mathfrak{X}(O)$이고, $g \in C^\infty(O)$에 대한 $(X|_O)g$를 $Xg$로 줄여 쓴다. 차트 $(U, x)$에서 $\frac{\partial}{\partial x_i}$는 $p$에서 $\frac{\partial}{\partial x_i}\big|_p$인 $U$ 위의 벡터장이고, $U$에서 $X = \sum_i (Xx_i)\frac{\partial}{\partial x_i}$이다. 함수 $Xx_i : U \to \mathbb{R}$를 $X$의 $x$에 관한 $i$번째 **성분**이라 한다.

**관련된 벡터장.** $F : M \to N$이 매끄럽고 $X \in \mathfrak{X}(M)$, $Y \in \mathfrak{X}(N)$이라 하자. 모든 $p \in M$에서 $d_pF(X_p) = Y_{F(p)}$이면 $X$와 $Y$가 **$F$-관련**이라 한다.

다음이 성립한다.

1. (매끄러움) $p \in M$마다 $X_p \in T_pM$을 주는 함수 $X$에 대하여 다음 셋은 같다.
   - (i) $X$는 매끄러운 벡터장이다.
   - (ii) $M$의 어떤 아틀라스의 모든 차트에서 성분 $Xx_i$가 매끄럽다.
   - (iii) 모든 $f \in C^\infty(M)$에서 $Xf$가 매끄럽다.
2. (도함수) 선형사상 $D : C^\infty(M) \to C^\infty(M)$이 모든 $f$, $g$에서 $D(fg) = f\,Dg + g\,Df$를 만족하면 $D$를 $C^\infty(M)$의 도함수라 하자. $X$를, $f$를 $Xf$로 보내는 사상으로 보내는 것은 $\mathfrak{X}(M)$에서 $C^\infty(M)$의 도함수 전체로 가는 전단사이다.
3. (리 괄호) $X, Y \in \mathfrak{X}(M)$이면 모든 $f \in C^\infty(M)$에서
   $$
   [X, Y]f = X(Yf) - Y(Xf)
   $$
   인 $[X, Y] \in \mathfrak{X}(M)$이 꼭 하나 있다. 이것을 $X$와 $Y$의 **리 괄호**(Lie bracket)라 한다.
   - (i) $[X, Y]$는 $X$와 $Y$ 각각에 대하여 $\mathbb{R}$ 위에서 선형이고 $[Y, X] = -[X, Y]$이며
     $$
     \begin{aligned}
     &[X, [Y, Z]] + [Y, [Z, X]] \\
     &\quad + [Z, [X, Y]] = 0
     \end{aligned}
     $$
     이다. $f, g \in C^\infty(M)$이면
     $$
     \begin{aligned}
     &[fX, gY] = fg\,[X, Y] \\
     &\quad + f(Xg)\,Y - g(Yf)\,X
     \end{aligned}
     $$
     이다.
   - (ii) $O \subseteq M$이 열린집합이면 $[X, Y]|_O = [X|_O, Y|_O]$이다. 차트 $(U, x)$에서 $X$와 $Y$의 성분이 $\xi_i$, $\eta_i$이면 $[X, Y]$의 $k$번째 성분은
     $$
     \sum_{i=1}^{m} \Bigl(\xi_i\,\frac{\partial \eta_k}{\partial x_i} - \eta_i\,\frac{\partial \xi_k}{\partial x_i}\Bigr)
     $$
     이다. 특히 $\bigl[\frac{\partial}{\partial x_i}, \frac{\partial}{\partial x_j}\bigr] = 0$이다.
   - (iii) $M \subseteq \mathbb{R}^N$이 [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]의 다양체이고 $m \ge 1$이면, 그 명제의 $\kappa$로 옮길 때 이 괄호는 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]와 같다.
4. (관련된 벡터장) $F : M \to N$이 매끄럽다고 하자.
   - (i) $X$와 $Y$가 $F$-관련인 것은 정확히 모든 $g \in C^\infty(N)$에서 $X(g \circ F) = (Yg) \circ F$일 때이다. $X_i$와 $Y_i$가 $F$-관련이면($i = 1, 2$) $[X_1, X_2]$와 $[Y_1, Y_2]$도 그렇다.
   - (ii) $F$가 미분동형이면 $X \in \mathfrak{X}(M)$과 $F$-관련인 $N$ 위의 벡터장이 꼭 하나 있다. 이것을 $F_*X$로 쓰고 $X$의 **밀기**(pushforward)라 한다. $F_*[X_1, X_2] = [F_*X_1, F_*X_2]$이다.
   - (iii) $F$가 [[constant-rank-theorem|잠김]]이고 $Y \in \mathfrak{X}(N)$이 모든 $p \in M$에서 $Y_{F(p)} \in d_pF(T_pM)$을 만족하면, $Y$와 $F$-관련인 $X \in \mathfrak{X}(M)$이 꼭 하나 있다. 특히 $L$이 $N$의 부분다양체이거나 [[submanifold-of-an-abstract-manifold|잠긴 부분다양체]]이고 모든 $p \in L$에서 $Y_p \in T_pL$이면, $L$ 위의 이 벡터장을 $Y|_L$로 쓴다. $Y$와 $Y'$이 그러하면 $[Y, Y']$도 그렇고 $[Y, Y']|_L = [Y|_L, Y'|_L]$이다.
5. (넓히기) $K \subseteq O \subseteq M$이고 $K$가 닫혀 있고 $O$가 열려 있으며 $X \in \mathfrak{X}(O)$이면, $K$를 포함하는 어떤 열린집합에서 $X$와 같고 $\operatorname{supp} \tilde X \subseteq O$인 $\tilde X \in \mathfrak{X}(M)$이 있다. $K$가 콤팩트하면 받침도 콤팩트하게 잡을 수 있다. 특히 모든 $v \in T_pM$에 대하여 $X_p = v$이고 받침이 콤팩트한 $X \in \mathfrak{X}(M)$이 있다.
:::

:::english
A **smooth vector field** on $M$ is a smooth section of $TM$; the set of them is $\mathfrak{X}(M)$, and $(Xf)(p) = X_p(f)$. Fields $X \in \mathfrak{X}(M)$ and $Y \in \mathfrak{X}(N)$ are **$F$-related** for a smooth $F : M \to N$ if $d_pF(X_p) = Y_{F(p)}$ for all $p$.

1. (Smoothness) A choice of $X_p \in T_pM$ for each $p$ is smooth exactly when its components in the charts of an atlas are smooth, and exactly when $Xf$ is smooth for all $f \in C^\infty(M)$.
2. (Derivations) $X \to (f \to Xf)$ is a bijection from $\mathfrak{X}(M)$ onto the derivations of the algebra $C^\infty(M)$.
3. (Lie bracket) There is a unique $[X, Y] \in \mathfrak{X}(M)$, the **Lie bracket**, with $[X, Y]f = X(Yf) - Y(Xf)$. It is bilinear over $\mathbb{R}$, antisymmetric, satisfies the Jacobi identity and $[fX, gY] = fg[X, Y] + f(Xg)Y - g(Yf)X$. It is compatible with restriction to open subsets, is given in a chart by $\sum_i(\xi_i\frac{\partial \eta_k}{\partial x_i} - \eta_i\frac{\partial \xi_k}{\partial x_i})$, and agrees with the earlier bracket for manifolds in $\mathbb{R}^N$.
4. (Related fields) $X$ and $Y$ are $F$-related exactly when $X(g \circ F) = (Yg) \circ F$ for all $g$; brackets of related fields are related. A diffeomorphism gives a **pushforward** $F_*X$. If $F$ is an immersion and $Y$ is tangent to its image along $F$, there is a unique $X$ that is $F$-related to $Y$; so fields tangent to a (possibly immersed) submanifold $L$ restrict to $L$, compatibly with brackets.
5. (Extension) A field on an open $O$ containing a closed set $K$ agrees near $K$ with a field on $M$ supported in $O$, compactly supported if $K$ is compact. Every tangent vector is the value of a compactly supported field.
:::

## 직관

벡터장은 점마다 방향을 하나씩 줍니다. 접벡터를 함수의 변화율을 내놓는 것으로 정의했으므로, 벡터장은 함수 $f$를 받아 점마다의 변화율, 곧 새 함수 $Xf$를 내놓습니다. (2)는 거꾸로 함수를 함수로 바꾸는 것 가운데 곱의 미분법을 따르는 것은 모두 벡터장이라고 말합니다.

벡터장을 두 번 이어서 쓴 $X(Yf)$에는 $f$의 두 번 미분이 들어 있어서 벡터장이 아닙니다. 순서를 바꾸어 뺀 $X(Yf) - Y(Xf)$에서는 두 번 미분한 항이 모두 지워지고 한 번 미분한 것만 남습니다. 남은 것이 리 괄호입니다. 좌표를 쓰지 않고 정의했으므로 좌표를 바꾸어도 그대로라는 것을 따로 확인할 일이 없고, 사상으로 이어진 벡터장의 괄호가 이어진다는 (4)도 식 두 줄로 나옵니다. $\mathbb{R}^N$ 안의 다양체에서 정의한 괄호와 견주어 새로운 것은, 둘레의 공간이 없는 다양체와 잠긴 부분다양체에서도 쓸 수 있다는 점입니다.

## 증명

:::idea
모든 것을 함수에 하는 일로 확인한다. 매끄러움은 $p$ 가까이에서 좌표 함수와 같은 $M$ 전체의 함수에 $X$를 써서 본다.
:::

:::hint
$X(Y(fg))$를 곱의 미분법으로 펼치고 $X$와 $Y$를 바꾼 것을 빼면 어느 항이 지워지는가?
:::

:::proof
**(1).** (i)과 (ii)가 같다는 것은 접다발의 (4)이다. (ii)이면 $U$에서 $Xf = \sum_i (Xx_i)\frac{\partial f}{\partial x_i}$이므로 (iii)이다. (iii)이라 하자. $(U, x)$가 차트이고 $p \in U$이면 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (7)의 (ii)에 의해 $p$의 어떤 근방 $O \subseteq U$에서 $x_i$와 같은 $f_i \in C^\infty(M)$이 있다. 도함수로 정의한 접공간의 (1), (2)에 의해 $O$에서 $Xx_i = Xf_i$이므로 $Xx_i$는 $p$의 근방에서 매끄럽다. 곧 (ii)이다.

**(2).** $Xf$가 곱의 미분법을 따른다는 것은 $X_p$가 도함수라는 것이다. 모든 $f$에서 $Xf = X'f$이면 모든 $p$에서 $X_p = X_p'$이다. $D$가 도함수이면 $X_p(f) = (Df)(p)$로 정한 $X_p$는 $p$에서의 도함수, 곧 접벡터이고, $Xf = Df$가 매끄러우므로 (1)에 의해 $X \in \mathfrak{X}(M)$이다.

**(3).** $Df = X(Yf) - Y(Xf)$는 선형이고
$$
\begin{aligned}
&X(Y(fg)) = X(f\,Yg + g\,Yf) \\
&\quad = (Xf)(Yg) + f\,X(Yg) \\
&\qquad + (Xg)(Yf) + g\,X(Yf)
\end{aligned}
$$
에서 $X$와 $Y$를 바꾼 것을 빼면 $D(fg) = f\,Dg + g\,Df$이다. (2)에 의해 $[X, Y]$가 꼭 하나 있다.

(i) 쌍선형과 반대칭은 정의에서 나온다. 야코비 항등식은 $X(Y(Zf))$ 꼴의 항 열둘이 둘씩 지워지는 것이다. 또
$$
\begin{aligned}
&fX(g\,Yh) - gY(f\,Xh) \\
&\quad = f(Xg)(Yh) + fg\,X(Yh) \\
&\qquad - g(Yf)(Xh) - fg\,Y(Xh)
\end{aligned}
$$
이다. (ii) $p \in O$이고 $g \in C^\infty(O)$이면 $p$의 근방 $O'$에서 $g$와 같은 $f \in C^\infty(M)$을 잡는다. $O'$에서 $Yg = Yf$, $Xg = Xf$이므로 $p$에서 $[X, Y]_p(g) = [X|_O, Y|_O]_p(g)$이다. $U$에서 $k$번째 성분은 $X(Yx_k) - Y(Xx_k) = X\eta_k - Y\xi_k$이다. (iii) 일치의 (5)의 (ii)이다.

**(4).** (i) $(d_pF(X_p))(g) = X_p(g \circ F)$이므로 첫 문장이 나온다. 그러면
$$
\begin{aligned}
&X_1(X_2(g \circ F)) = X_1((Y_2g) \circ F) \\
&\quad = (Y_1(Y_2g)) \circ F
\end{aligned}
$$
이고 첨자를 바꾼 것을 빼면 둘째 문장이 나온다. (ii) $q \in N$에서의 값은 $d_{F^{-1}(q)}F(X_{F^{-1}(q)})$일 수밖에 없고, 이것은 $TF \circ X \circ F^{-1}$이므로 매끄럽다. (iii) $d_pF$가 단사이므로 $d_pF(X_p) = Y_{F(p)}$인 $X_p$는 꼭 하나이다. 계수 정리의 (3)에 의해 $p$의 근방 $U$와 $F(U)$를 포함하는 열린집합 $V$와 $\rho \circ F|_U$가 항등사상인 매끄러운 $\rho : V \to U$가 있다. $U$에서 $X_q = d_{F(q)}\rho(d_qF(X_q)) = d_{F(q)}\rho(Y_{F(q)})$, 곧 $X = T\rho \circ Y \circ F$이므로 $X$는 매끄럽다. 마지막 문장은 $F$가 포함사상일 때 (i)을 쓴 것이다. $[Y|_L, Y'|_L]$과 $[Y, Y']$이 포함사상으로 관련되므로 $p \in L$에서 $[Y, Y']_p \in T_pL$이다.

**(5).** [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 (3)에 의해 $K$를 포함하는 열린집합에서 $1$이고 $\operatorname{supp} f \subseteq O$인 $f \in C^\infty(M)$이 있다. $fX$를 $O$ 밖에서 $0$으로 넓힌 것이 $\tilde X$이다. $O$와 $M - \operatorname{supp} f$에서 매끄러우므로 매끄럽다. $K$가 콤팩트하면 $\operatorname{supp} f$도 콤팩트하게 잡는다. 마지막 문장은 차트 $(U, x)$에서 상수 성분 $v(x_i)$를 갖는 벡터장과 $K = \{p\}$에 이것을 쓴 것이다.
:::

## 예시와 반례

:::example[교환하지 않는 두 벡터장]
$\mathbb{R}^2$에서 $X = \frac{\partial}{\partial x_1}$, $Y = x_1\frac{\partial}{\partial x_2}$이면 $X(Yf) = \frac{\partial f}{\partial x_2} + x_1\frac{\partial^2 f}{\partial x_1 \partial x_2}$이고 $Y(Xf) = x_1\frac{\partial^2 f}{\partial x_2 \partial x_1}$이므로 $[X, Y] = \frac{\partial}{\partial x_2}$입니다. 괄호는 $X$와 $Y$가 점마다 어떤 벡터인지만으로는 정해지지 않습니다. $x_1 = 0$인 점에서 $Y_p = 0$이지만 $[X, Y]_p \ne 0$입니다.
:::

:::example[구면에 접하는 회전]
$\mathbb{R}^3$에서 $R_3 = x_1\frac{\partial}{\partial x_2} - x_2\frac{\partial}{\partial x_1}$과 $R_1 = x_2\frac{\partial}{\partial x_3} - x_3\frac{\partial}{\partial x_2}$는 원점이 중심인 모든 구면에 접합니다. 함수 $\lVert x \rVert^2$을 $0$으로 보내기 때문입니다. (4)의 (iii)에 의해 괄호
$$
\begin{aligned}
[R_3, R_1] &= x_1\frac{\partial}{\partial x_3} - x_3\frac{\partial}{\partial x_1}
\end{aligned}
$$
도 구면에 접하고, 계산한 식에서도 $\lVert x \rVert^2$을 $0$으로 보냅니다.
:::

:::counterexample[미분동형이 아니면 밀기가 없을 수 있다]
$F : \mathbb{R} \to \mathbb{R}$, $F(t) = t^2$과 $X = \frac{d}{dt}$를 봅시다. $d_tF(X_t) = 2t$인데 $F(1) = F(-1)$이면서 $2 \ne -2$이므로, $X$와 $F$-관련인 벡터장은 없습니다.
:::

## 확인 질문

:::check[모든 $f \in C^\infty(M)$에서 $[fX, Y] = f[X, Y]$이면 $Y$에 대해 무엇을 말할 수 있는가?]
(3)의 (i)에 의해 모든 $f$에서 $(Yf)X = 0$입니다. $X_p \ne 0$인 점 $p$에서는 모든 $f$에서 $Y_p(f) = 0$이므로 $Y_p = 0$입니다. $X_p = 0$인 점에서는 아무것도 말할 수 없습니다.
:::

:::check[$m = 1$이면 $[X, Y]$는 늘 $0$인가?]
아닙니다. $\mathbb{R}$에서 $X = \frac{d}{dt}$, $Y = t\frac{d}{dt}$이면 $[X, Y] = \frac{d}{dt}$입니다. $m = 0$이면 모든 벡터장이 $0$이므로 늘 $0$입니다.
:::

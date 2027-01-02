---
title: 리 군의 불변 형식과 마우러–카르탕 방정식
title_en: "Invariant Forms on a Lie Group and the Maurer–Cartan Equation"
aliases: ["왼쪽 불변 형식", "왼쪽 불변 미분형식", "마우러–카르탕 방정식", "마우러–카르탕 형식", "left-invariant differential form", "Maurer–Cartan equation", "Maurer–Cartan form"]
kind: theorem
field: lie-groups
msc: ["22E15", "58A10"]
level: grad
summary: "왼쪽 곱으로 당겨도 변하지 않는 미분형식은 항등원에서의 값 하나로 정해진다. 그 외미분은 리 대수의 괄호만으로 계산되고, 1-형식에서 적은 것이 마우러–카르탕 방정식이다. 외미분을 두 번 하면 0이라는 것이 야코비 항등식과 같다는 것과, 행렬군에서의 꼴을 증명한다."
requires: [lie-group, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, frobenius-by-forms, vector-field-as-derivation, lie-algebra, dual-space]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Lie groups; Lie algebras, 3b-liegroups.tex:17–29, 204–310; Lie derivative, 8-differentialforms.tex:771–778"
    checked: original
    note: "왼쪽 불변 벡터장의 정의 204–215행, 그것이 항등원에서의 값으로 정해진다는 것 246–288행, 왼쪽 불변 벡터장의 틀 305–310행이다. 왼쪽 불변 형식의 (1)은 이것을 쌍대로 옮긴 꼴이다. 예시 '하이젠베르크 군'의 군은 17–29행의 것과 같은 대상이다. 이 항목의 계산에 쓰는 1-형식의 불변 공식은 8-differentialforms.tex:771–778행의 연습문제이다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "Definition 2.16 다음의 문단, p. 33"
    checked: original
    note: "왼쪽 불변 형식의 정의와, 항등원에서의 값을 왼쪽 이동으로 옮겨 왼쪽 불변 형식을 만드는 식이 있다. (1)의 구성과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
리 군, $L_g$, 왼쪽 불변 벡터장 $X^v$, 리 대수 $\mathfrak{g}$는 [[lie-group|리 군과 그 리 대수]]의 것이고, 형식과 당김, $\operatorname{Alt}^k$는 [[differential-form-on-a-manifold|다양체 위의 미분형식]], 외미분은 [[exterior-derivative-on-a-manifold|다양체의 외미분]]의 것이다. $G$, $H$는 리 군이고 $n = \dim G$이며 $k$, $l$은 $0$ 이상인 정수이다.

**왼쪽 불변 형식.** $\omega \in \Omega^k(G)$가 모든 $g \in G$에서 $L_g^*\omega = \omega$를 만족하면 $\omega$를 **왼쪽 불변**(left-invariant)이라 한다. $\alpha \in \operatorname{Alt}^k(\mathfrak{g})$에 대하여 $g$에서의 값이
$$
(\alpha^L)_g = (d_gL_{g^{-1}})^*\alpha
$$
인 것을 $\alpha^L$로 쓴다.

**괄호로 정한 연산.** $V$가 유한차원 실벡터공간이고 $[\cdot, \cdot] : V \times V \to V$가 쌍선형이며 모든 $v$에서 $[v, v] = 0$이라 하자. 야코비 항등식은 가정하지 않는다. $\alpha \in \operatorname{Alt}^k(V)$에 대하여 $k \ge 1$이면
$$
\begin{aligned}
&(\delta\alpha)(v_0, \dots, v_k) \\
&\ = \sum_{0 \le i < j \le k} (-1)^{i+j}\,\alpha([v_i, v_j], v_0, \dots, \\
&\qquad\qquad \widehat{v_i}, \dots, \widehat{v_j}, \dots, v_k)
\end{aligned}
$$
로, $k = 0$이면 $\delta\alpha = 0$으로 둔다. $\widehat{v_i}$는 $v_i$를 뺀다는 표시이다.

다음이 성립한다.

1. (항등원에서의 값)
   - (i) $\alpha^L$은 매끄러운 왼쪽 불변 $k$-형식이고, $v_1, \dots, v_k \in \mathfrak{g}$이면 $\alpha^L(X^{v_1}, \dots, X^{v_k})$는 값이 $\alpha(v_1, \dots, v_k)$인 상수함수이다.
   - (ii) $\alpha$를 $\alpha^L$로 보내는 것은 $\operatorname{Alt}^k(\mathfrak{g})$에서 왼쪽 불변 $k$-형식 전체의 공간으로 가는 선형 동형사상이고, 역은 $\omega$를 $\omega_e$로 보낸다. $\alpha \ne 0$이면 $\alpha^L$은 어느 점에서도 $0$이 아니다.
   - (iii) $\omega \in \Omega^k(G)$가 왼쪽 불변인 것은 정확히 모든 $v_1, \dots, v_k \in \mathfrak{g}$에서 $\omega(X^{v_1}, \dots, X^{v_k})$가 상수함수일 때이다.
2. (쐐기곱과 외미분) $\alpha \in \operatorname{Alt}^k(\mathfrak{g})$, $\beta \in \operatorname{Alt}^l(\mathfrak{g})$이면 $\alpha^L \wedge \beta^L = (\alpha \wedge \beta)^L$이고 $d(\alpha^L) = (\delta\alpha)^L$이다. 특히 왼쪽 불변 형식의 외미분은 왼쪽 불변이고, $k = 1$이면
   $$
   d(\alpha^L)(X^v, X^w) = -\alpha([v, w])
   $$
   이다.
3. (**마우러–카르탕 방정식**) $e_1, \dots, e_n$이 $\mathfrak{g}$의 기저이고 $e_1^\vee, \dots, e_n^\vee$가 [[dual-space|쌍대기저]]이며 $[e_i, e_j] = \sum_l c_{i,j,l}\,e_l$이라 하자. $\omega_l = (e_l^\vee)^L$로 쓰면
   $$
   d\omega_l = -\sum_{1 \le i < j \le n} c_{i,j,l}\,\omega_i \wedge \omega_j
   $$
   이다. $G$의 점마다 $\omega_1, \dots, \omega_n$의 값은 쌍대공간의 기저이다.
4. (야코비 항등식) $V$와 $[\cdot, \cdot]$가 위와 같다고 하자. 모든 $\xi \in \operatorname{Alt}^1(V)$에서 $\delta(\delta\xi) = 0$인 것은 정확히 $[\cdot, \cdot]$가 야코비 항등식을 만족할 때이다.
5. (준동형) $\varphi : G \to H$가 리 군 준동형이고 $\alpha \in \operatorname{Alt}^k(\mathfrak{h})$이면 $\varphi^*(\alpha^L) = \bigl((d_e\varphi)^*\alpha\bigr)^L$이다.
6. (행렬군) $N$이 자연수이고 $P \in GL_N(\mathbb{R})$의 $(i, j)$ 성분을 $x_{ij}(P)$, $P^{-1}$의 $(i, j)$ 성분을 $y_{ij}(P)$라 하자. $GL_N(\mathbb{R})$ 위의 $1$-형식
   $$
   \theta_{ij} = \sum_{a=1}^{N} y_{ia}\,dx_{aj}
   $$
   는 왼쪽 불변이고, $A \in M_{N \times N}(\mathbb{R})$이면 $\theta_{ij}(X^A)$는 $A$의 $(i, j)$ 성분이며
   $$
   d\theta_{ij} = -\sum_{a=1}^{N} \theta_{ia} \wedge \theta_{aj}
   $$
   이다. $S$가 $GL_N(\mathbb{R})$의 부분군이면서 부분다양체이면 $\theta_{ij}$를 $S$로 제한한 것도 $S$에서 왼쪽 불변이고 같은 식을 만족한다.
:::

:::english
Let $G$ be a Lie group of dimension $n$ with Lie algebra $\mathfrak{g}$. A form $\omega$ is **left-invariant** if $L_g^*\omega = \omega$ for all $g$. For $\alpha \in \operatorname{Alt}^k(\mathfrak{g})$ put $(\alpha^L)_g = (d_gL_{g^{-1}})^*\alpha$. For a bilinear bracket with $[v, v] = 0$ on a finite-dimensional real vector space $V$ define $\delta : \operatorname{Alt}^k(V) \to \operatorname{Alt}^{k+1}(V)$ by
$$
\begin{aligned}
&(\delta\alpha)(v_0, \dots, v_k) \\
&\ = \sum_{i<j} (-1)^{i+j}\,\alpha([v_i, v_j], v_0, \dots, \\
&\qquad\qquad \widehat{v_i}, \dots, \widehat{v_j}, \dots, v_k),
\end{aligned}
$$
and $\delta = 0$ for $k = 0$.

1. (Value at the identity) $\alpha \to \alpha^L$ is a linear isomorphism from $\operatorname{Alt}^k(\mathfrak{g})$ onto the left-invariant $k$-forms, with inverse $\omega \to \omega_e$; $\alpha^L(X^{v_1}, \dots, X^{v_k})$ is the constant $\alpha(v_1, \dots, v_k)$, and a form is left-invariant exactly when all these functions are constant.
2. (Wedge and $d$) $\alpha^L \wedge \beta^L = (\alpha \wedge \beta)^L$ and $d(\alpha^L) = (\delta\alpha)^L$. For $k = 1$, $d(\alpha^L)(X^v, X^w) = -\alpha([v, w])$.
3. (**Maurer–Cartan equation**) If $[e_i, e_j] = \sum_l c_{i,j,l}e_l$ and $\omega_l = (e_l^\vee)^L$, then $d\omega_l = -\sum_{i<j} c_{i,j,l}\,\omega_i \wedge \omega_j$.
4. (Jacobi identity) $\delta(\delta\xi) = 0$ for all $\xi \in \operatorname{Alt}^1(V)$ exactly when the bracket satisfies the Jacobi identity.
5. (Homomorphisms) $\varphi^*(\alpha^L) = ((d_e\varphi)^*\alpha)^L$ for a homomorphism $\varphi : G \to H$ of Lie groups.
6. (Matrix groups) On $GL_N(\mathbb{R})$ the entries $\theta_{ij} = \sum_a y_{ia}\,dx_{aj}$ of $P^{-1}dP$ are left-invariant, $\theta_{ij}(X^A)$ is the $(i, j)$ entry of $A$, and $d\theta_{ij} = -\sum_a \theta_{ia} \wedge \theta_{aj}$. The same holds for their restrictions to a subgroup that is a submanifold.
:::

## 직관

리 군에서는 왼쪽 곱으로 항등원을 아무 점으로나 옮길 수 있습니다. 그래서 왼쪽 곱으로 변하지 않는 것은 항등원에서의 값만 알면 됩니다. 벡터장이 그랬고 형식도 그렇습니다. 형식은 점마다 다른 값을 갖는 함수들로 적히지만, 왼쪽 불변 형식은 유한차원 벡터공간의 원소 하나입니다.

외미분도 유한차원의 계산이 됩니다. 불변 공식에서 함수를 벡터장으로 미분하는 항은 그 함수가 상수이므로 사라지고, 괄호가 든 항만 남습니다. 그래서 $d$가 리 대수의 괄호를 기억합니다. 기저로 적으면 괄호의 계수가 그대로 외미분의 계수에 부호를 바꾸어 나타납니다.

야코비 항등식은 괄호의 공리 가운데 외우기 까다로운 것인데, 쌍대 쪽에서는 외미분을 두 번 하면 $0$이라는 짧은 말이 됩니다.

## 증명

:::idea
왼쪽 불변 벡터장의 틀에서 값을 본다. $\alpha^L$은 이 틀에서 상수이므로 불변 공식의 첫째 합이 사라진다. 나머지는 모두 항등원에서의 선형대수이다.
:::

:::hint
$\xi \in \operatorname{Alt}^1(V)$에 대하여 $(\delta\xi)(v, w) = -\xi([v, w])$이다. $\delta(\delta\xi)(u, v, w)$를 정의대로 펼치면 $\xi$ 안에 무엇이 모이는가?
:::

:::proof
**(1).** $d_eL_g(v) = X^v_g$이고 $L_{g^{-1}} \circ L_g$가 항등사상이므로 $d_gL_{g^{-1}}(X^v_g) = v$이다. 그래서 $\alpha^L(X^{v_1}, \dots, X^{v_k})$의 $g$에서의 값은 $\alpha(v_1, \dots, v_k)$이다. 매끄러움을 보자. $k = 0$이면 상수함수이다. $k \ge 1$이라 하고 $e_1, \dots, e_n$을 $\mathfrak{g}$의 기저라 하자. $X^{e_1}, \dots, X^{e_n}$은 점마다 기저이고 매끄러우므로, $X \in \mathfrak{X}(G)$는 매끄러운 함수 $f_i$로 $X = \sum_i f_iX^{e_i}$로 적힌다. 차트에서 성분의 행렬의 역행렬을 곱해 $f_i$를 얻기 때문이다. 따라서 $\alpha^L$에 벡터장 $k$개를 넣은 함수는 이런 함수들의 곱에 상수를 곱해 더한 것이어서 매끄럽고, 다양체 위의 미분형식의 (7)의 (iii)에 의해 $\alpha^L$은 형식이다.

왼쪽 불변 벡터장은 $d_hL_g(X^v_h) = X^v_{gh}$를 만족하므로 $\omega \in \Omega^k(G)$이면
$$
\begin{aligned}
&(L_g^*\omega)_h(X^{v_1}_h, \dots, X^{v_k}_h) \\
&\ = \omega_{gh}(X^{v_1}_{gh}, \dots, X^{v_k}_{gh})
\end{aligned}
$$
이다. $X^v_h$들이 $T_hG$를 채우므로, $\omega$가 왼쪽 불변인 것은 정확히 모든 $g, h, v_i$에서 오른쪽이 $\omega_h(X^{v_1}_h, \dots, X^{v_k}_h)$와 같을 때, 곧 (iii)의 함수가 상수일 때이다. $k = 0$이면 $\omega(gh) = \omega(h)$라는 말이고 역시 상수라는 것과 같다. 이것이 (iii)이고, (i)의 $\alpha^L$은 왼쪽 불변이다. (ii) $(\alpha^L)_e = \alpha$이다. $\omega$가 왼쪽 불변이면 (iii)에 의해 $\omega$와 $(\omega_e)^L$은 모든 $X^{v_i}$에서 같은 상수를 주므로 같다. $d_gL_{g^{-1}}$이 동형사상이므로 $\alpha \ne 0$이면 $(\alpha^L)_g \ne 0$이다.

**(2).** 첫째 식은 당김이 쐐기곱을 보존한다는 것이다. $k = 0$이면 $\alpha^L$은 상수함수이므로 $d(\alpha^L) = 0$이다. $k \ge 1$이면 다양체의 외미분의 (5)에 $X^{v_0}, \dots, X^{v_k}$를 넣는다. 첫째 합은 상수함수를 미분한 것이므로 $0$이고, $[X^{v_i}, X^{v_j}] = X^{[v_i, v_j]}$이므로 둘째 합은 값이 $(\delta\alpha)(v_0, \dots, v_k)$인 상수함수이다. 이것이 모든 $v_i$에서 성립하므로 $\delta\alpha = (d(\alpha^L))_e$는 교대형식이고 $d(\alpha^L) = (\delta\alpha)^L$이다. $k = 1$이면 합의 항은 $i = 0$, $j = 1$ 하나이다.

**(3).** 다양체 위의 미분형식의 (1)의 (i)에 의해 $\delta e_l^\vee$는 $e_i^\vee \wedge e_j^\vee$, $i < j$의 일차결합이고 계수는 $(\delta e_l^\vee)(e_i, e_j) = -e_l^\vee([e_i, e_j]) = -c_{i,j,l}$이다. (2)를 쓴다. 마지막 문장은 $(d_gL_{g^{-1}})^*$가 쌍대공간 사이의 동형사상이라는 것이다.

**(4).** $(\delta\xi)(v, w) = -\xi([v, w])$는 $V$ 위의 $2$-교대형식이다. 정의에 의해
$$
\begin{aligned}
&\delta(\delta\xi)(u, v, w) \\
&\ = -(\delta\xi)([u, v], w) + (\delta\xi)([u, w], v) \\
&\quad - (\delta\xi)([v, w], u) \\
&\ = \xi\bigl([[u, v], w] - [[u, w], v] \\
&\qquad\qquad + [[v, w], u]\bigr) \\
&\ = -\xi\bigl([u, [v, w]] + [v, [w, u]] \\
&\qquad\qquad + [w, [u, v]]\bigr)
\end{aligned}
$$
이다. 마지막 등식은 $[a, b] = -[b, a]$에서 나온다. 모든 $\xi$에서 $0$인 벡터는 $0$뿐이므로 증명되었다.

**(5).** $\varphi \circ L_g = L_{\varphi(g)} \circ \varphi$이므로 $L_{\varphi(g)}^{-1} \circ \varphi = \varphi \circ L_{g^{-1}}$이고
$$
\begin{aligned}
(\varphi^*\alpha^L)_g &= (d_g\varphi)^*(d_{\varphi(g)}L_{\varphi(g)^{-1}})^*\alpha \\
&= (d_gL_{g^{-1}})^*(d_e\varphi)^*\alpha
\end{aligned}
$$
이다.

**(6).** 리 군과 그 리 대수의 (8)에 의해 $X^A_P = PA$이므로 $dx_{aj}(X^A)$의 $P$에서의 값은 $PA$의 $(a, j)$ 성분이고, $\theta_{ij}(X^A)$의 값은 $P^{-1}PA = A$의 $(i, j)$ 성분이다. 이것은 $P$에 따르지 않으므로 (1)의 (iii)에 의해 $\theta_{ij}$는 왼쪽 불변이다. $A = [a_{ij}]$, $B = [b_{ij}]$이면 (2)에 의해
$$
\begin{aligned}
&d\theta_{ij}(X^A, X^B) \\
&\ = -\sum_{a=1}^{N} (a_{ia}b_{aj} - b_{ia}a_{aj}) \\
&\ = -\sum_{a=1}^{N} (\theta_{ia} \wedge \theta_{aj})(X^A, X^B)
\end{aligned}
$$
이다. $X^A$들이 점마다 접공간을 채우므로 식이 나온다. $S$는 리 군과 그 리 대수의 (7)에 의해 리 군이고 포함사상이 리 군 준동형이므로, (5)에 의해 제한한 것은 왼쪽 불변이다. 당김은 외미분과 바뀌고 쐐기곱을 보존하므로 같은 식을 만족한다.
:::

## 예시와 반례

:::example[하이젠베르크 군]
대각선이 $1$인 $3 \times 3$ 위삼각행렬의 군 $S$에서 $(1,2)$, $(2,3)$, $(1,3)$ 성분을 $x$, $y$, $z$라 하면, $S$는 $GL_3(\mathbb{R})$의 부분군이면서 부분다양체입니다. $P^{-1}$의 첫째 행은 $(1, -x, xy - z)$이므로
$$
\begin{aligned}
&\theta_{12} = dx, \quad \theta_{23} = dy, \\
&\theta_{13} = dz - x\,dy
\end{aligned}
$$
이고 $d\theta_{13} = -dx \wedge dy = -\theta_{12} \wedge \theta_{23}$입니다. $\theta_{13} \wedge d\theta_{13} = -dx \wedge dy \wedge dz$는 어느 점에서도 $0$이 아니므로, [[frobenius-by-forms|형식으로 쓴 프로베니우스 정리]]의 (4)에 의해 $\theta_{13}$이 정하는 이차원 접분포는 대합적이 아닙니다.
:::

:::example[아벨군]
$G$가 덧셈군 $\mathbb{R}^n$이면 $X^v$는 상수 벡터장이고 괄호는 모두 $0$입니다. 왼쪽 불변 형식은 계수가 상수인 형식이고, 마우러–카르탕 방정식은 $d(dx_l) = 0$입니다.
:::

:::counterexample[좌표의 미분이 왼쪽 불변은 아니다]
$a > 0$이고 $b$가 실수인 행렬 $\begin{pmatrix} a & b \\ 0 & 1 \end{pmatrix}$의 군에서 $g$의 성분이 $a_0$, $b_0$이면 $L_g$는 $(a, b)$를 $(a_0a, a_0b + b_0)$으로 보냅니다. 그래서 $L_g^*(db) = a_0\,db$이고 $db$는 왼쪽 불변이 아닙니다. 왼쪽 불변인 것은 $\theta_{11} = a^{-1}da$와 $\theta_{12} = a^{-1}db$이고, $d\theta_{12} = -a^{-2}\,da \wedge db = -\theta_{11} \wedge \theta_{12}$입니다.
:::

## 확인 질문

:::check[리 대수 $\mathfrak{g}$가 가환이면 왼쪽 불변 형식의 외미분은 무엇인가?]
모두 $0$입니다. (2)의 $\delta\alpha$의 모든 항에 괄호가 들어 있기 때문입니다.
:::

:::check[왼쪽 불변 $1$-형식 $\alpha^L$의 외미분이 $0$인 것은 $\alpha$에 대한 어떤 조건인가?]
모든 $v, w \in \mathfrak{g}$에서 $\alpha([v, w]) = 0$이라는 조건입니다. (2)에서 $d(\alpha^L)(X^v, X^w) = -\alpha([v, w])$이고, 왼쪽 불변 벡터장이 점마다 접공간을 채우기 때문입니다.
:::

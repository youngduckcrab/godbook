---
title: 경계까지의 정칙성
title_en: Regularity up to the Boundary
aliases: [전역 정칙성, 경계까지 매끄러운 해, 그린 함수의 경계까지의 매끄러움, global regularity, boundary regularity]
kind: theorem
field: partial-differential-equations
msc: ["35B65", "35J05", "35J25"]
level: grad
summary: 경계가 매끄러운 유계 열린집합에서 푸아송 방정식의 약한 해가 영역 전체에서 자료보다 두 차수 높은 소볼레프 공간에 들고, 자료가 경계까지 매끄러우면 해도 경계까지 매끄럽다는 것을 증명한다. 디리클레 고유함수와 그린 함수에 적용하여 연속인 모든 경계값에 대한 푸아송의 식을 얻고, 모서리가 있으면 결론이 깨지는 예를 든다.
requires: [bounded-domain-with-smooth-boundary, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, boundary-trace-on-smooth-domains, regularity-at-a-flat-boundary, difference-quotients-and-interior-regularity, higher-sobolev-spaces-and-continuity, sobolev-space-h1, sobolev-space-h1-zero, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, weak-derivative, weak-solution-of-the-dirichlet-problem, poincare-friedrichs-inequality, product-and-change-of-variables-in-h1, change-of-variables-in-l2, k-times-differentiable-inverse-function-theorem, smooth-bump-functions, smooth-map-on-a-subset, compact-space, interior-and-closure, classical-and-weak-solutions, maximum-principle-on-a-compact-set, dirichlet-eigenvalues-of-a-bounded-open-set, fundamental-solution-of-the-laplacian, green-function-of-a-bounded-domain, representation-by-green-functions, hopf-boundary-point-lemma, stone-weierstrass-theorem, connected-component, reentrant-corner-example, classical-solvability-of-the-poisson-problem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "정리 ell_regular (elliptic.tex:5241–5264)와 차트로 펴는 부분 (elliptic.tex:6101–6219), 따름정리 ell_fCi_uCi 와 그다음 따름정리 (elliptic.tex:6221–6252), 명제 ell_GreenF_prop (elliptic.tex:6259–6265)"
    checked: original
    note: "출처의 정리는 경계가 유한 번 미분가능할 때까지 다루고 일반의 2차 타원형 작용소에 대하여 모든 차수의 노름 부등식을 적는다. 여기서는 경계가 매끄러운 경우의 라플라시안만 다루고, 노름 부등식은 (1)의 f 가 제곱적분가능한 경우에만 적는다. 고유벡터와 조화함수의 경계까지의 매끄러움은 출처의 따름정리와 명제이다."
  - ref: clason-finite-element-methods
    loc: "Theorem 2.9, Theorem 2.10 과 그 뒤의 설명 (p.23)"
    checked: original
    note: "Theorem 2.9 는 경계가 유한 번 미분가능한 영역에서 해가 두 차수 높은 공간에 든다는 것, Theorem 2.10 은 볼록 다각형과 평행육면체에서 f 가 제곱적분가능할 때의 것이며, 둘 다 다른 문헌을 가리키고 증명은 싣지 않는다. 바로 뒤에서 볼록하지 않은 다각형에서는 들어간 꼭짓점 때문에 이런 정칙성을 얻을 수 없다고 말로 적으며, (5)의 (i)이 그 예이다. 이 항목은 경계가 매끄러운 경우만 증명하고 볼록 다각형에서의 결론은 쓰지 않는다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "2.6절의 Theorem 2.35, p.69"
    checked: original
    note: "경계까지의 정칙성을 횔더 공간에서 진술하고, 증명은 앞 절의 방법을 고쳐 쓰면 된다고 방향만 적는다. 이 항목은 소볼레프 공간에서 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $\nu$는 바깥쪽 단위법벡터이다. 연결이라고는 가정하지 않는다. $\mathbf{H}^k(\Omega)$는 [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $C^k(\overline{\Omega})$와 $C^\infty(\overline{\Omega})$는 [[regularity-at-a-flat-boundary|평평한 경계에서의 정칙성]]의 것이다. 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 것이다.

1. (약한 해) $f \in \mathbf{L}^2(\Omega)$이고 $u \in \mathbf{H}^1_0(\Omega)$가 $-\operatorname{lap} u = f$의 약한 해라 하자.
   - (i) $u \in \mathbf{H}^2(\Omega)$이고, $\Omega$만으로 정해지는 실수 $C$가 있어 $\lVert u \rVert_{\mathbf{H}^2} \le C\lVert f \rVert$이다.
   - (ii) $k$가 $0$ 이상인 정수이고 $f \in \mathbf{H}^k(\Omega)$이면 $u \in \mathbf{H}^{k+2}(\Omega)$이다.
2. (매끄러운 자료) $f_0 \in C^\infty(\overline{\Omega})$이고 $g : \mathbb{R}^n \to \mathbb{R}$가 [[smooth-map-on-a-subset|매끄럽다]]고 하자. $\overline{\Omega}$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며
   $$
   \begin{aligned}
   -\operatorname{lap} U(x) &= f_0(x) & &(x \in \Omega), \\
   U(x) &= g(x) & &(x \in \partial\Omega)
   \end{aligned}
   $$
   인 $U$가 정확히 하나 있고, $U \in C^\infty(\overline{\Omega})$이다.
3. (고유함수) $e \in \mathbf{H}^1_0(\Omega)$가 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]] $\lambda$의 고유벡터이면 $e = J_\Omega U$인 $U \in C^\infty(\overline{\Omega})$가 정확히 하나 있고, $\Omega$에서 $-\operatorname{lap} U = \lambda U$, $\partial\Omega$에서 $U = 0$이다.
4. (그린 함수) $y \in \Omega$이고 $w_y$와 $\mathfrak{G}_\Omega$가 [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 것이라 하자. 그린 함수의 부호는 $\operatorname{lap} u = f$에 맞춘 것이다.
   - (i) $w_y \in C^\infty(\overline{\Omega})$이다. 따라서 [[representation-by-green-functions|그린 함수로 적은 해]]의 (4)의 가정이 모든 $\Omega$에서 성립한다.
   - (ii) $p \in \partial\Omega$에서 $x$의 함수 $\mathfrak{G}_\Omega(x, y)$의 바깥쪽 법선도함수는, $p$가 $y$를 포함하는 [[connected-component|연결 성분]]의 경계점이면 양수이고 아니면 $0$이다.
   - (iii) (푸아송의 식) $g : \partial\Omega \to \mathbb{R}$가 연속이고 $u$가 경계값이 $g$인 조화함수이면 모든 $x \in \Omega$에서
     $$
     u(x) = \int_{\partial\Omega} g(y)\,\partial_{\nu, y}\mathfrak{G}_\Omega(x, y)\,d\sigma(y)
     $$
     이다.
5. (모서리가 있으면)
   - (i) 경계가 매끄럽다는 가정을 빼면 (1)의 (i)은 거짓이다. [[reentrant-corner-example|안으로 꺾인 모서리]]의 $\Sigma$에서는 $f$가 $\overline{\Sigma}$의 둘레에서 매끄러운 함수의 제한이어도 $u \notin \mathbf{H}^2(\Sigma)$이다.
   - (ii) 볼록이어도 (2)는 거짓이다. $\Omega = (0, 1)^2$이고 $f_0 = 1$, $g = 0$이면 (2)의 $U$는 정확히 하나 있지만 $C^2(\overline{\Omega})$의 원소가 아니다.
6. (연속함수로 읽기) $k$가 $0$ 이상인 정수이고 $w \in \mathbf{H}^{n+k}(\Omega)$이면 $w = J_\Omega U$인 $U \in C^k(\overline{\Omega})$가 정확히 하나 있다. 모든 $m$에서 $w \in \mathbf{H}^m(\Omega)$이면 이 $U$는 $C^\infty(\overline{\Omega})$의 원소이다.
:::

:::english
Let $\Omega \subset \mathbb{R}^n$ be a bounded open set with smooth boundary, not necessarily connected.

1. Let $u \in \mathbf{H}^1_0(\Omega)$ be the weak solution of $-\operatorname{lap} u = f$, $f \in \mathbf{L}^2(\Omega)$. Then $u \in \mathbf{H}^2(\Omega)$ and $\lVert u \rVert_{\mathbf{H}^2} \le C\lVert f \rVert$ with $C$ depending only on $\Omega$. If $f \in \mathbf{H}^k(\Omega)$, then $u \in \mathbf{H}^{k+2}(\Omega)$.
2. If $f_0 \in C^\infty(\overline{\Omega})$ and $g$ is smooth on $\mathbb{R}^n$, the problem $-\operatorname{lap} U = f_0$ in $\Omega$, $U = g$ on $\partial\Omega$ has exactly one solution $U$ that is continuous on $\overline{\Omega}$ and twice continuously differentiable in $\Omega$, and $U \in C^\infty(\overline{\Omega})$.
3. Every Dirichlet eigenvector is given by exactly one $U \in C^\infty(\overline{\Omega})$, and $-\operatorname{lap} U = \lambda U$ in $\Omega$, $U = 0$ on $\partial\Omega$.
4. Let $\mathfrak{G}_\Omega(x, y) = \mathfrak{v}(x - y) - w_y(x)$ be the Green's function (for $\operatorname{lap} u = f$). Then $w_y \in C^\infty(\overline{\Omega})$. The outward normal derivative of $\mathfrak{G}_\Omega(\cdot, y)$ is positive at boundary points of the component containing $y$ and $0$ at the other boundary points. For every continuous $g$ on $\partial\Omega$, the harmonic function with boundary values $g$ is $u(x) = \int_{\partial\Omega} g(y)\,\partial_{\nu, y}\mathfrak{G}_\Omega(x, y)\,d\sigma(y)$.
5. Without smoothness of the boundary, (1)(i) fails for a sector with a reentrant corner, and (2) fails for the square $(0, 1)^2$ with $f_0 = 1$, $g = 0$: the solution is not in $C^2(\overline{\Omega})$.
6. If $w \in \mathbf{H}^{n+k}(\Omega)$, there is exactly one $U \in C^k(\overline{\Omega})$ with $w = J_\Omega U$. If $w \in \mathbf{H}^m(\Omega)$ for all $m$, then $U \in C^\infty(\overline{\Omega})$.
:::

## 직관

경계가 매끄러우면 경계의 점 둘레를 확대할수록 평평해 보입니다. 좌표를 바꾸어 그 부분을 정말 평평하게 펴면 [[regularity-at-a-flat-boundary|평평한 경계에서의 정칙성]]을 쓸 수 있습니다. 라플라시안은 좌표를 바꾸면 계수가 있는 타원형 작용소가 되지만, 그 정리는 처음부터 그런 작용소를 다루었습니다. 경계는 콤팩트이므로 이런 조각 유한 개로 덮이고, 안쪽은 이미 아는 안쪽 정칙성이 맡습니다.

(5)는 이 방법이 왜 모서리에서 멈추는지 보여 줍니다. 모서리는 아무리 확대해도 모서리이고, 매끄러운 좌표 변환으로 펼 수 없습니다. 안으로 꺾인 모서리에서는 해의 기울기까지 한없이 커집니다. 정사각형에서는 모서리에서 두 변을 따라 $0$이라는 조건이 두 이계도함수를 모두 $0$으로 만들어 방정식과 부딪칩니다.

그린 함수에 쓰면 앞에서 가정으로 두었던 것이 채워집니다. 경계가 매끄러운 영역에서는 푸아송의 식이 연속인 모든 경계값에서 성립합니다. 다만 $\mathfrak{G}_\Omega$를 식으로 구해 주지는 않습니다.

## 증명

:::idea
정의함수를 마지막 좌표로 삼는 차트로 경계를 펴고, 좌표를 바꾼 방정식이 평평한 경계의 가정 (B)를 만족하는지 확인합니다. 나머지는 단위분할로 이어 붙이는 것입니다. (2)–(4)는 경계값을 빼서 경계에서 $0$인 문제로 바꾸면 (1)과 (6)에서 나옵니다.
:::

:::hint
$\Omega = \{G > 0\}$이면 $y_n = G(x)$를 새 좌표로 쓸 때 $\Omega$는 $y_n > 0$이 됩니다. 나머지 좌표는 무엇으로 잡으면 야코비 행렬이 가역일까요?
:::

:::hint
$w_y$의 경계값은 $\mathfrak{v}(x - y)$입니다. 이 함수는 $x = y$에서 매끄럽지 않지만 경계에서만 쓰입니다. 경계값을 바꾸지 않고 이 함수를 $\mathbb{R}^n$ 전체에서 매끄러운 함수로 고쳐 보세요.
:::

:::proof
**차트.** $G$를 $\Omega$의 정의함수라 하고 $p \in \partial\Omega$라 하자. $\partial_{i_0}G(p) \ne 0$인 가장 작은 $i_0$을 잡고, $\Phi(x)$의 처음 $n - 1$개의 성분을 $i \ne i_0$인 $x_i - p_i$들로, 마지막 성분을 $G(x)$로 정한다. $D\Phi(p)$는 가역이고 $\Phi(p) = 0$이므로 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (2)에 의해 $\Phi$는 $p$의 어떤 열린 둘레에서 $0$의 열린 둘레 $W$로의 매끄러운 미분동형이다. $\overline{Q_r} \subseteq W$인 $r > 0$을 잡고 그 역함수를 $Q_r$로 제한한 것을 $T$, $O = T(Q_r)$라 하자. $T$와 $T^{-1}$의 모든 편도함수는 유계이고, $\overline{\Omega} = \{G \ge 0\}$이므로
$$
\begin{aligned}
T(Q_r^+) &= O \cap \Omega, \\
T(\{x \in Q_r : x_n \ge 0\}) &= O \cap \overline{\Omega}
\end{aligned}
$$
이다. $U = T(Q_{r/2})$는 $p$를 포함하는 열린집합이다. 이런 $(r, T)$를 $p$의 **차트**라 하자. 경계의 점마다 차트가 있으므로 $U$들은 콤팩트 집합 $\partial\Omega$의 열린 덮개이고, [[compact-space|유한 개]]의 $U_1, \dots, U_q$가 $\partial\Omega$를 덮는다. 그 차트를 $(r_i, T_i)$로 쓴다. $\overline{\Omega} - (U_1 \cup \dots \cup U_q)$는 $\Omega$에 포함되는 콤팩트 집합이므로, 이것을 포함하고 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린집합 $U_0$이 있다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 $U_0, \dots, U_q$에 딸린 $\overline{\Omega}$의 단위분할 $\chi_0, \dots, \chi_q$를 잡는다.

**펼친 방정식.** $u$와 $f$가 (1)과 같고 $(r, T)$가 차트라 하자. $T$를 $Q_r^+$로 제한한 것도 $T$로 쓰고
$$
\begin{gathered}
y = T^*(\operatorname{res}_{O \cap \Omega}u), \quad J = |\det DT|, \\
B = J\,DT^{-1}DT^{-T}, \\
\widehat{f} = \mathsf{M}_JT^*(\operatorname{res}_{O \cap \Omega}f)
\end{gathered}
$$
라 하자. $B$의 성분은 $C^\infty(\overline{Q_r^+})$의 원소이고, $\langle B\xi, \xi \rangle = J\lVert DT^{-T}\xi \rVert^2$이며 $J$와 $DT^{-T}$는 $\overline{Q_r}$까지 연속이고 가역이므로 $\langle B\xi, \xi \rangle \ge c\lVert \xi \rVert^2$인 $c > 0$이 있다. $v \in \mathbf{H}^1_0(Q_r^+)$이면 공간 𝐇¹₀(Ω)의 (4)에 의해 $v' = (T^{-1})^*v \in \mathbf{H}^1_0(O \cap \Omega)$이고, [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (3)과 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)의 (i)에 의해
$$
\begin{aligned}
\langle \mathsf{M}_B\mathsf{D}y, \mathsf{D}v \rangle &= \langle \mathsf{D}\operatorname{res}_{O \cap \Omega}u, \mathsf{D}v' \rangle \\
&= \langle \operatorname{res}_{O \cap \Omega}f, v' \rangle = \langle \widehat{f}, v \rangle
\end{aligned}
$$
이다. 곧 $y$는 $Q_r^+$에서 $-\operatorname{div}(B\operatorname{grad} y) = \widehat{f}$를 약한 꼴로 만족한다.

$\chi \in C_c^\infty(Q_r)$이면 $\chi \circ T^{-1}$를 $O$ 밖에서 $0$으로 늘인 $\widehat{\chi}$는 $C_c^\infty(O)$의 원소이다. $\varphi \in C_c^\infty(\Omega)$가 주는 원소가 $\mathbf{H}^1(\Omega)$에서 $u$에 가까우면, $\widehat{\chi}\varphi \in C_c^\infty(O \cap \Omega)$가 주는 원소는 $\mathbf{H}^1(O \cap \Omega)$에서 $\mathsf{M}_{\widehat{\chi}}\operatorname{res}_{O \cap \Omega}u$에 가깝다. 따라서 이것은 $\mathbf{H}^1_0(O \cap \Omega)$의 원소이고, 당긴 $\mathsf{M}_\chi y$는 $\mathbf{H}^1_0(Q_r^+)$의 원소이다. 그러므로 평평한 경계에서의 정칙성의 가정 (B)가 $A = B$, $u = y$, $f = \widehat{f}$로 성립한다.

**1의 증명.** $f \in \mathbf{H}^k(\Omega)$라 하자. 약한 도함수의 곱과 변수변환의 (2)와 더 높은 차수의 소볼레프 공간과 연속성의 (1)의 (iv)를 되풀이하면, $T$와 $T^{-1}$로 당기는 것은 $\mathbf{H}^k$를 지키고 $\widehat{f} \in \mathbf{H}^k(Q_r^+)$이다. 평평한 경계에서의 정칙성의 (2)의 (i)에 의해 $y$를 $Q_{r/2}^+$로 제한한 것은 $\mathbf{H}^{k+2}(Q_{r/2}^+)$의 원소이고, 따라서 $i = 1, \dots, q$에서 $\operatorname{res}_{U_i \cap \Omega}u \in \mathbf{H}^{k+2}(U_i \cap \Omega)$이다. [[difference-quotients-and-interior-regularity|차분몫과 안쪽 정칙성]]의 (4)의 (i)에 의해 $\operatorname{res}_{U_0}u \in \mathbf{H}^{k+2}(U_0)$이다.

$\chi_i$는 $U_i$에 포함되는 콤팩트 집합 $C_i$ 밖에서 $0$이다. $\mathsf{M}_{\chi_i}u$를 $U_i \cap \Omega$로 제한한 것은 $\mathbf{H}^{k+2}(U_i \cap \Omega)$의 원소이고 $\Omega - C_i$로 제한한 것은 $0$이며, 이 두 열린집합의 합집합은 $\Omega$이다. 그러므로 길이가 $k + 2$ 이하인 번호 열마다, $U_i \cap \Omega$에서의 약한 도함수를 $0$으로 늘인 것이 [[weak-derivative|약한 도함수]]의 (5)의 (ii)에 의해 $\mathsf{M}_{\chi_i}u$의 약한 도함수이고, $\mathsf{M}_{\chi_i}u \in \mathbf{H}^{k+2}(\Omega)$이다. $u = \sum_i\mathsf{M}_{\chi_i}u$이므로 (ii)가 성립한다.

$k = 0$이면 평평한 경계에서의 정칙성의 (1)과 차분몫과 안쪽 정칙성의 (3)의 (i)이 크기를 준다. 차트와 단위분할은 $\Omega$만으로 골라 두었으므로 $\lVert u \rVert_{\mathbf{H}^2} \le C'(\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1})$이고 $C'$은 $f$와 $u$에 상관없다. 디리클레 문제의 약한 해의 (2)와 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $\lVert u \rVert_{\mathbf{H}^1}$은 $\lVert f \rVert$의 상수배 이하이므로 (i)이 성립한다.

**6의 증명.** 더 높은 차수의 소볼레프 공간과 연속성의 (3)에 의해 $w = J_\Omega W_0$인 $k$번 연속미분가능한 $W_0 : \Omega \to \mathbb{R}$가 있다. 차트 $(r_i, T_i)$에서 $T_i^*\operatorname{res}_{O_i \cap \Omega}w \in \mathbf{H}^{n+k}(Q_{r_i}^+)$이므로, 평평한 경계에서의 정칙성의 (3)에 의해 이것을 $Q_{r_i/2}^+$에서 주는 $V_i \in C^k(\overline{Q_{r_i/2}^+})$가 있다. 연속함수는 자기가 주는 원소로 정해지므로 $U_i \cap \Omega$에서 $W_0 = V_i \circ T_i^{-1}$이다. 오른쪽과 그 $k$차 이하의 편도함수는 $U_i \cap \overline{\Omega}$까지 연속으로 늘어난다. $U_i$들이 $\partial\Omega$를 덮고, $\Omega$가 $\overline{\Omega}$에서 조밀하므로 늘인 값은 $i$에 따르지 않는다. 따라서 $W_0$은 $C^k(\overline{\Omega})$의 원소 $U$로 늘어난다. $U$는 $w$로 정해지므로 모든 차수에서 같은 $U$를 얻고, 마지막 주장도 성립한다.

**2의 증명.** *유일성.* 그런 두 함수의 차는 $\Omega$에서 조화이고 $\partial\Omega$에서 $0$이다. 경계가 매끄러운 유계 열린집합의 (4)와 유계 열린집합의 그린 함수의 (7)에 의해 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)를 $K = \overline{\Omega}$로 쓸 수 있고, 차는 $0$이다.

*존재.* $F = f_0 + \operatorname{lap} g \in C^\infty(\overline{\Omega})$라 하고 $u \in \mathbf{H}^1_0(\Omega)$를 $-\operatorname{lap} u = J_\Omega F$의 약한 해라 하자. $F$의 모든 편도함수가 유계이므로 $J_\Omega F$는 모든 $k$에서 $\mathbf{H}^k(\Omega)$의 원소이고, (1)과 (6)에 의해 $u = J_\Omega W$인 $W \in C^\infty(\overline{\Omega})$가 있다. [[boundary-trace-on-smooth-domains|매끄러운 경계에서의 경계 자취]]의 (1)과 (4)에 의해 $J_{\partial\Omega}(W|_{\partial\Omega}) = \operatorname{Trc} u = 0$이므로 $\int_{\partial\Omega} W^2\,d\sigma = 0$이고, [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (1)에 의해 $\partial\Omega$에서 $W = 0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (2)에 의해 $\Omega$에서 $-\operatorname{lap} W = F$이다. $U = W + g$가 구하는 함수이다.

**3의 증명.** $e$는 $-\operatorname{lap} u = \lambda e$의 약한 해이다. $e \in \mathbf{H}^k(\Omega)$이면 (1)에 의해 $e \in \mathbf{H}^{k+2}(\Omega)$이므로 $e$는 모든 $\mathbf{H}^k(\Omega)$의 원소이다. (6)에 의해 $e = J_\Omega U$인 $U \in C^\infty(\overline{\Omega})$가 정확히 하나 있고, (2)의 증명에서처럼 $\partial\Omega$에서 $U = 0$이고 $\Omega$에서 $-\operatorname{lap} U = \lambda U$이다.

**4의 증명.** (i) 단위분할의 (4)에서 $q = 1$인 경우에 의해, $\partial\Omega$의 둘레에서 $1$이고 $\mathbb{R}^n - \{y\}$에 포함되는 콤팩트 집합 밖에서 $0$인 매끄러운 $\chi$가 있다. [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]는 $0$ 밖에서 매끄러우므로, $g(x) = \chi(x)\mathfrak{v}(x - y)$($x \ne y$), $g(y) = 0$은 $\mathbb{R}^n$에서 매끄럽고 $\partial\Omega$에서 $w_y$와 같다. $f_0 = 0$인 (2)의 $U$는 유일성에 의해 $w_y$이다.

(ii) $p \in \partial\Omega$이고 $y$를 포함하는 성분을 $V$라 하자. 경계가 매끄러운 유계 열린집합의 (6)에 의해 $p$는 꼭 한 성분의 폐포에 든다. $p \notin \overline{V}$이면 $p$의 둘레의 $\overline{\Omega}$에서 $\mathfrak{G}_\Omega(\cdot, y) = 0$이므로 법선도함수는 $0$이다. $p \in \overline{V}$라 하자. 같은 항목의 (4)에 의해, $R > 0$이 작으면 $B = B(p - R\nu(p), R)$는 $\Omega$에 포함되고 $y \notin \overline{B}$이다. $B$는 연결이고 $p \in \overline{B}$이므로 $B \subseteq V$이다. $B$에서 $\mathfrak{G}_\Omega(\cdot, y)$는 조화이고, 그린 함수의 (2)의 (i)($n = 1$이면 (5)의 (ii))에 의해 음수이며 $p$에서 $0$이다. [[hopf-boundary-point-lemma|호프의 경계점 보조정리]]의 (1)에 의해 법선도함수는 양수이다.

(iii) 계수가 유리수인 다항식에는 번호를 붙일 수 있고, [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 $\partial\Omega$에서 $|g - q| < 1/k$인 것이 있다. 번호가 가장 작은 것을 $q_k$라 하면 $(q_k)$는 $\partial\Omega$에서 $g$로 고르게 수렴하고, (2)에 의해 경계값이 $q_k$인 조화함수는 $C^\infty(\overline{\Omega})$의 원소이다. 그린 함수로 적은 해의 (4)의 (ii)를 쓴다.

**5의 증명.** (i)은 안으로 꺾인 모서리의 (1)과 (3)이다. (ii) $\Omega$는 볼록이므로 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (i)과 (2)에 의해 $U$가 정확히 하나 있다. $U \in C^2(\overline{\Omega})$라 하자. $t \to 0+$이면 $x_1$의 함수 $U(x_1, t)$는 $0$으로 고르게 수렴하고, $\partial_1U(x_1, t)$와 $\partial_1\partial_1U(x_1, t)$도 $\partial_1U(x_1, 0)$과 $\partial_1\partial_1U(x_1, 0)$으로 고르게 수렴한다. 그러므로 $\partial_1\partial_1U(x_1, 0)$은 영함수의 이계도함수이고 $0$이다. 마찬가지로 $\partial_2\partial_2U(0, x_2) = 0$이다. 두 함수는 $(0, 0)$까지 연속이므로 거기서 $\operatorname{lap} U = 0$이다. 그런데 $\Omega$에서 $-\operatorname{lap} U = 1$이므로 극한값은 $-1$이어야 하고, 모순이다.
:::

## 예시와 반례

:::example[공에서 고유함수의 매끄러움]
$n = 3$이고 $\Omega = B(0, 1)$이면 $U(x) = \frac{\sin(\pi r)}{r}$($r = \lVert x \rVert$, $U(0) = \pi$)은 $-\operatorname{lap} U = \pi^2U$이고 $r = 1$에서 $0$입니다. 식에 $r$로 나누는 부분이 있어 중심에서 나쁠 것처럼 보이지만, $\frac{\sin(\pi r)}{r}$의 멱급수에는 $r$의 짝수 거듭제곱만 나오므로 $\mathbb{R}^3$ 전체에서 매끄럽습니다. (3)은 식을 모르는 영역에서도 이런 일이 중심뿐 아니라 경계에서도 일어난다는 것입니다.
:::

:::example[정사각형에서도 좋은 자료가 있다]
$\Omega = (0, 1)^2$에서 $f_0(x) = 2\pi^2\sin(\pi x_1)\sin(\pi x_2)$이면 해 $\sin(\pi x_1)\sin(\pi x_2)$는 평면 전체에서 매끄럽습니다. 이때 $f_0$은 네 꼭짓점에서 $0$입니다. (5)의 (ii)의 논증을 보면 $g = 0$이고 해가 $C^2(\overline{\Omega})$에 들려면 $f_0$이 꼭짓점에서 $0$이어야 합니다. 모서리가 있는 영역에서는 자료의 매끄러움 말고도 꼭짓점마다 맞추어야 할 조건이 생깁니다.
:::

:::counterexample[경계값이 연속이기만 하면 해는 경계까지 미분가능하지 않을 수 있다]
$\Omega$가 평면의 단위원판이고 경계값이 $g(\cos\theta, \sin\theta) = |\theta|$($|\theta| \le \pi$)라 합니다. $\Omega$의 경계와 $f_0 = 0$은 매끄럽지만 경계값이 연속미분가능하지 않으므로, 조화함수 $u$는 $C^1(\overline{\Omega})$의 원소가 아닙니다. $u$가 거기에 들면 $u$를 경계의 원을 따라 읽은 함수도 연속미분가능해야 하기 때문입니다. (4)의 (iii)은 이런 $g$에서도 성립합니다.
:::

## 확인 질문

:::check[이 정리는 해가 있다는 것도 증명하는가?]
(1)은 이미 있는 약한 해의 매끄러움만 말합니다. 해의 존재는 디리클레 문제의 약한 해에서 왔습니다. 그래도 둘을 합치면 (2)처럼 고전적 해의 존재를 얻습니다. 먼저 해가 쉽게 나오는 넓은 공간에서 해를 찾고, 그 해가 생각보다 매끄럽다는 것을 나중에 보이는 순서입니다.
:::

:::check[노이만 문제의 약한 해에도 (1)을 그대로 쓸 수 있는가?]
쓸 수 없습니다. 이 항목의 증명은 해가 경계에서 $0$이라는 것을 차분몫을 시험 원소로 쓸 때와 나란한 도함수에 귀납 가정을 쓸 때 사용합니다. 노이만 문제에서는 시험 원소의 범위와 경계 조건이 다르므로 그 부분을 새로 따져야 하고, 이 강의에서는 하지 않습니다.
:::

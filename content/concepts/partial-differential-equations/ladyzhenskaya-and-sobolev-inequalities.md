---
title: 라디젠스카야 부등식과 소볼레프 부등식
title_en: The Ladyzhenskaya and Sobolev Inequalities
aliases: [라디젠스카야 부등식, 소볼레프 부등식, 가글리아르도–니런버그 부등식, 𝐇¹₀ 의 원소의 곱, Ladyzhenskaya inequality, Sobolev inequality, Gagliardo–Nirenberg inequality]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "26D10"]
level: grad
summary: 3차원까지의 공간에서 함수의 네제곱과 여섯제곱의 적분을 함수와 기울기의 제곱적분으로 누르는 부등식을 상수까지 증명한다. 이것으로 𝐇¹₀ 의 원소 둘과 셋의 곱을 𝐋² 의 원소로 정하고, 비선형 방정식에서 쓰는 삼중 적분의 식과 콤팩트성을 얻는다.
requires: [complex-l2-and-sobolev-spaces, complex-valued-integrals-over-open-sets, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, multiplication-operators-on-l2-of-an-open-set, sobolev-space-h1, sobolev-space-h1-zero, weak-derivatives-of-classical-functions, extension-from-a-dense-subspace, space-of-bounded-operators, smooth-bump-functions, fundamental-theorem-of-calculus-first-form, weighted-am-gm-inequality, normed-space, compact-operator, rellich-theorem]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "First Sobolev's inequalities 의 (ii)와 그 증명 (pp.90–95); Further Sobolev's theorems (pp.96–97)"
    checked: original
    note: "출처는 기울기의 L^p 노름으로 np/(n−p) 제곱의 적분을 누르는 부등식을 증명한다. n = 3, p = 2 이면 (4)의 여섯제곱 부등식과 지수가 같다. 좌표마다 선적분으로 |u| 를 누르고 횔더 부등식을 되풀이한 뒤 u 의 거듭제곱에 쓰는 길이며, 상수의 값은 밝히지 않는다. 예시 '지수는 늘이기가 정한다'는 출처가 p.91 에서 높이와 길이가 정해진 봉우리로 지수를 얻는 것과 같은 발상이다. pp.96–97 에는 가글리아르도–니런버그–소볼레프 부등식이 일반의 지수로 증명 없이 있다. 그 지수의 관계식에 l = 1, j = k = 0, p = q = 2 를 넣고 r = 4, 6 으로 두면 (1)의 p = 4, 6 과 (2)–(4)의 지수가 나온다. 출처가 함께 적은 범위 p ≤ r ≤ q 는 이 경우를 담지 않는다. 상수를 밝힌 증명과 (5)–(8)은 이 사이트에서 썼다."
  - ref: ozanski-pooley-leray-review
    loc: "3.3 Characterisation of singularities, 식 (3.21) 뒤의 설명 (p.33)"
    checked: original
    note: "출처는 3차원에서 여섯제곱의 적분을 기울기로 누르는 부등식을 가글리아르도–니런버그–소볼레프 부등식이라는 이름으로 증명 없이 쓴다. (4)의 첫 식에 해당한다."
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "2절, 식 (2.2), (2.3)과 각주 9 (pp. 8–9)"
    checked: original
    note: "가글리아르도–니런버그 부등식을 바닥상태로 적은 최적의 상수와 함께 인용한다. p = 3 으로 두면 N = 2, 3 에서 (2)와 (3)의 마지막 식과 지수가 같다. 각주는 끝의 지수에서 이것이 소볼레프 매장이 된다고 적는다."
  - ref: dionne-partial-differential-equations
    loc: "Imbedding 절, In ℝⁿ 소절의 표, sobolev.tex:3038–3068"
    checked: original
    note: "ℝⁿ 에서 H^{1,p} 가 들어가는 L^q 의 지수를 증명 없이 표로 적는다. p = 2 일 때 n = 1 의 L^∞, n = 2 의 모든 q ≥ 2, n = 3 의 2 ≤ q ≤ 6 이 (1)–(4)의 지수를 담는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 열린집합이며 공집합이어도 된다. $\mathbf{L}^2(\Omega; \mathbb{C})$, $\mathbf{H}^1_0(\Omega; \mathbb{C})$, $\mathcal{R}^2(\Omega; \mathbb{C})$, $C_c^k(\Omega; \mathbb{C})$, $J_\Omega$, $\mathsf{D}_j$, $\mathsf{M}_g$, 켤레 $\overline{u}$, 실수인 원소는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고 $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2$이다. 실수 $r > 0$에 대하여 $0^r = 0$이고, $0$ 이상인 모든 실수 $x$에서 $x^0 = 1$로 둔다.

(1)–(4)에서 $\varphi \in C_c^1(\mathbb{R}^n; \mathbb{C})$이고 적분은 모두 $\mathbb{R}^n$ 위의 것이며
$$
\begin{gathered}
\lVert \varphi \rVert^2 = \int |\varphi|^2, \\
\lVert \partial_j\varphi \rVert^2 = \int |\partial_j\varphi|^2, \\
\lVert \partial\varphi \rVert^2 = \sum_{j=1}^{n}\lVert \partial_j\varphi \rVert^2
\end{gathered}
$$
이다. $\varphi \in C_c^1(\Omega; \mathbb{C})$이면 $0$으로 늘인 함수에 쓴다.

1. ($n = 1$) 모든 $x$에서 $|\varphi(x)|^2 \le \lVert \varphi \rVert\lVert \varphi' \rVert$이고, 실수 $p \ge 2$에 대하여
   $$
   \int |\varphi|^p \le \lVert \varphi \rVert^{p/2+1}\lVert \varphi' \rVert^{p/2-1}
   $$
   이다.
2. ($n = 2$, **라디젠스카야 부등식**, Ladyzhenskaya's inequality)
   $$
   \begin{aligned}
   \int |\varphi|^4 &\le \lVert \varphi \rVert^2\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert \\
   &\le \tfrac12\lVert \varphi \rVert^2\lVert \partial\varphi \rVert^2
   \end{aligned}
   $$
   이다.
3. ($n = 3$, 네제곱)
   $$
   \int |\varphi|^4 \le \lVert \varphi \rVert\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert\lVert \partial_3\varphi \rVert
   $$
   이다. 오른쪽은 $\frac12\lVert \varphi \rVert\lVert \partial_3\varphi \rVert(\lVert \partial_1\varphi \rVert^2 + \lVert \partial_2\varphi \rVert^2)$ 이하이고
   $$
   \frac{1}{3\sqrt3}\lVert \varphi \rVert\lVert \partial\varphi \rVert^3
   $$
   이하이다.
4. (여섯제곱) $n = 3$이면 (**소볼레프 부등식**, Sobolev's inequality)
   $$
   \begin{aligned}
   &\int |\varphi|^6 \\
   &\quad \le 64\lVert \partial_1\varphi \rVert^2\lVert \partial_2\varphi \rVert^2\lVert \partial_3\varphi \rVert^2 \\
   &\quad \le \tfrac{64}{27}\lVert \partial\varphi \rVert^6
   \end{aligned}
   $$
   이고, $n = 2$이면
   $$
   \begin{aligned}
   &\int |\varphi|^6 \\
   &\quad \le \tfrac94\Bigl(\int |\varphi|^4\Bigr)\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert \\
   &\quad \le \tfrac{9}{16}\lVert \varphi \rVert^2\lVert \partial\varphi \rVert^4
   \end{aligned}
   $$
   이다.

(5)–(8)에서는 $n \le 3$이고 $K_1 = 1$, $K_2 = \frac12$, $K_3 = \frac{1}{3\sqrt3}$, $L_1 = 1$, $L_2 = \frac{9}{16}$, $L_3 = \frac{64}{27}$이다. $u, v, z, w$는 따로 말이 없으면 $\mathbf{H}^1_0(\Omega; \mathbb{C})$의 원소이다.

5. (두 원소의 곱)
   - (i) 모든 $\varphi, \psi \in C_c^\infty(\Omega; \mathbb{C})$에서 $(J_\Omega\varphi)(J_\Omega\psi) = J_\Omega(\varphi\psi)$인 연속 사상
     $$
     \begin{gathered}
     \mathbf{H}^1_0(\Omega; \mathbb{C}) \times \mathbf{H}^1_0(\Omega; \mathbb{C}) \\
     \to \mathbf{L}^2(\Omega; \mathbb{C})
     \end{gathered}
     $$
     가 정확히 하나 있다. $(u, v)$에서의 값을 $uv$로 쓴다. 이 **곱**은 두 자리에서 각각 복소 선형이고 $uv = vu$, $\overline{uv} = \overline{u}\,\overline{v}$이다. 실수인 원소의 곱은 실수인 원소이다.
   - (ii) $N_4(u) = \lVert u\overline{u} \rVert^{1/2}$은 $\mathbf{H}^1_0(\Omega; \mathbb{C})$ 위의 노름이고 $N_4(\overline{u}) = N_4(u)$이며
     $$
     \begin{gathered}
     \lVert uv \rVert \le N_4(u)N_4(v), \\
     N_4(u)^4 \le K_n\lVert u \rVert^{4-n}\lVert \mathsf{D}u \rVert^n
     \end{gathered}
     $$
     이다.
   - (iii) $y \in \mathbf{L}^2(\Omega; \mathbb{C})$에 대하여 $y = uv$인 것은 정확히 모든 $\eta \in C_c^\infty(\Omega; \mathbb{C})$에서
     $$
     \langle y, J_\Omega\eta \rangle = \langle \mathsf{M}_{\overline{\eta}}u, \overline{v} \rangle
     $$
     일 때이다.
   - (iv) $N$이 $\Omega$에서 [[integral-on-an-open-set|뺄 수 있는 집합]]이고(공집합이어도 된다) $f, g \in \mathcal{R}^2(\Omega - N; \mathbb{C})$라 하자. $u = J_\Omega f$이고 $v = J_\Omega g$이면 $fg \in \mathcal{R}^2(\Omega - N; \mathbb{C})$이고 $uv = J_\Omega(fg)$이다. 특히 $N_4(u)^4 = \int_{\Omega - N} |f|^4$이다.
   - (v) $h : \Omega \to \mathbb{C}$가 연속미분가능하고 $h$와 모든 $\partial_jh$가 유계이면 $\mathsf{M}_h(uv) = (\mathsf{M}_hu)v$이다.
6. (삼중 적분) 모든 $j$에서 $|\langle uv, \mathsf{D}_jz \rangle| \le N_4(u)N_4(v)\lVert \mathsf{D}_jz \rVert$이고
   $$
   \begin{aligned}
   &\langle uv, \mathsf{D}_j\overline{z} \rangle + \langle uz, \mathsf{D}_j\overline{v} \rangle \\
   &\quad + \langle vz, \mathsf{D}_j\overline{u} \rangle = 0
   \end{aligned}
   $$
   이다. $u$, $v$, $z$가 실수인 원소이면 $\langle uv, \mathsf{D}_jz \rangle + \langle uz, \mathsf{D}_jv \rangle + \langle vz, \mathsf{D}_ju \rangle = 0$이다.
7. (콤팩트성) $(u_m)$이 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서 유계이고 $\mathbf{L}^2(\Omega; \mathbb{C})$에서 $u$로 수렴하면 $N_4(u_m - u)$는 $0$으로 수렴한다. $(v_m)$과 $v$도 그러하면 $(u_mv_m)$은 $\mathbf{L}^2(\Omega; \mathbb{C})$에서 $uv$로 수렴한다.
8. (세 원소의 곱)
   - (i) 모든 $\varphi, \psi, \chi \in C_c^\infty(\Omega; \mathbb{C})$에서 $J_\Omega\varphi$, $J_\Omega\psi$, $J_\Omega\chi$를 $J_\Omega(\varphi\psi\chi)$로 보내는 연속 사상 $\mathbf{H}^1_0(\Omega; \mathbb{C})^3 \to \mathbf{L}^2(\Omega; \mathbb{C})$가 정확히 하나 있다. 그 값을 $uvz$로 쓴다. 이것은 세 자리에서 각각 복소 선형이고, 세 원소의 순서를 바꾸어도 같으며, $\overline{uvz} = \overline{u}\,\overline{v}\,\overline{z}$이다.
   - (ii) $N_6(u) = \lVert u\overline{u}u \rVert^{1/3}$은 $\mathbf{H}^1_0(\Omega; \mathbb{C})$ 위의 노름이고 $N_6(\overline{u}) = N_6(u)$이며
     $$
     \begin{gathered}
     \lVert uvz \rVert \le N_6(u)N_6(v)N_6(z), \\
     N_6(u)^6 \\
     \le L_n\lVert u \rVert^{6-2n}\lVert \mathsf{D}u \rVert^{2n}
     \end{gathered}
     $$
     이다. $n \le 2$이면 (7)의 가정에서 $N_6(u_m - u)$도 $0$으로 수렴한다.
   - (iii) $\langle uvz, w \rangle = \langle uv, \overline{z}w \rangle$이다. 특히 $\langle u\overline{u}u, u \rangle = N_4(u)^4$이다. 모든 $\eta \in C_c^\infty(\Omega; \mathbb{C})$에서 $\langle uvz, J_\Omega\eta \rangle = \langle uv, \mathsf{M}_\eta\overline{z} \rangle$이다.
   - (iv) $N$이 $\Omega$에서 뺄 수 있는 집합이고 $f, g, h \in \mathcal{R}^2(\Omega - N; \mathbb{C})$가 차례로 $u$, $v$, $z$를 주면 $fgh \in \mathcal{R}^2(\Omega - N; \mathbb{C})$이고 $uvz = J_\Omega(fgh)$이다. $uv \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이면 $uvz$는 $uv$와 $z$의 (5)의 곱이다.
:::

:::english
$n$ is a natural number and $\Omega$ is an open subset of $\mathbb{R}^n$, possibly empty. $\mathbf{L}^2(\Omega; \mathbb{C})$, $\mathbf{H}^1_0(\Omega; \mathbb{C})$, $\mathcal{R}^2(\Omega; \mathbb{C})$, $C_c^k(\Omega; \mathbb{C})$, $J_\Omega$, $\mathsf{D}_j$, $\mathsf{M}_g$, the conjugate $\overline{u}$ and real elements are those of the item on complex L² and Sobolev spaces, and $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2$. For real $r > 0$ we put $0^r = 0$, and $x^0 = 1$ for every real $x \ge 0$.

In (1)–(4), $\varphi \in C_c^1(\mathbb{R}^n; \mathbb{C})$, all integrals are over $\mathbb{R}^n$, and
$$
\begin{gathered}
\lVert \varphi \rVert^2 = \int |\varphi|^2, \\
\lVert \partial_j\varphi \rVert^2 = \int |\partial_j\varphi|^2, \\
\lVert \partial\varphi \rVert^2 = \sum_{j=1}^{n}\lVert \partial_j\varphi \rVert^2.
\end{gathered}
$$
For $\varphi \in C_c^1(\Omega; \mathbb{C})$ they are applied to the extension by $0$.

1. ($n = 1$) $|\varphi(x)|^2 \le \lVert \varphi \rVert\lVert \varphi' \rVert$ for all $x$, and for real $p \ge 2$
   $$
   \int |\varphi|^p \le \lVert \varphi \rVert^{p/2+1}\lVert \varphi' \rVert^{p/2-1}.
   $$
2. ($n = 2$, **Ladyzhenskaya's inequality**)
   $$
   \begin{aligned}
   \int |\varphi|^4 &\le \lVert \varphi \rVert^2\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert \\
   &\le \tfrac12\lVert \varphi \rVert^2\lVert \partial\varphi \rVert^2.
   \end{aligned}
   $$
3. ($n = 3$, fourth powers)
   $$
   \int |\varphi|^4 \le \lVert \varphi \rVert\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert\lVert \partial_3\varphi \rVert.
   $$
   The right side is at most $\frac12\lVert \varphi \rVert\lVert \partial_3\varphi \rVert(\lVert \partial_1\varphi \rVert^2 + \lVert \partial_2\varphi \rVert^2)$ and at most
   $$
   \frac{1}{3\sqrt3}\lVert \varphi \rVert\lVert \partial\varphi \rVert^3.
   $$
4. (Sixth powers) For $n = 3$ (**Sobolev's inequality**)
   $$
   \begin{aligned}
   &\int |\varphi|^6 \\
   &\quad \le 64\lVert \partial_1\varphi \rVert^2\lVert \partial_2\varphi \rVert^2\lVert \partial_3\varphi \rVert^2 \\
   &\quad \le \tfrac{64}{27}\lVert \partial\varphi \rVert^6,
   \end{aligned}
   $$
   and for $n = 2$
   $$
   \begin{aligned}
   &\int |\varphi|^6 \\
   &\quad \le \tfrac94\Bigl(\int |\varphi|^4\Bigr)\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert \\
   &\quad \le \tfrac{9}{16}\lVert \varphi \rVert^2\lVert \partial\varphi \rVert^4.
   \end{aligned}
   $$

In (5)–(8), $n \le 3$ and $K_1 = 1$, $K_2 = \frac12$, $K_3 = \frac{1}{3\sqrt3}$, $L_1 = 1$, $L_2 = \frac{9}{16}$, $L_3 = \frac{64}{27}$. Unless stated otherwise $u, v, z, w$ are elements of $\mathbf{H}^1_0(\Omega; \mathbb{C})$.

5. (Products of two elements)
   - (i) There is exactly one continuous map
     $$
     \begin{gathered}
     \mathbf{H}^1_0(\Omega; \mathbb{C}) \times \mathbf{H}^1_0(\Omega; \mathbb{C}) \\
     \to \mathbf{L}^2(\Omega; \mathbb{C})
     \end{gathered}
     $$
     with $(J_\Omega\varphi)(J_\Omega\psi) = J_\Omega(\varphi\psi)$ for all $\varphi, \psi \in C_c^\infty(\Omega; \mathbb{C})$. Its value at $(u, v)$ is written $uv$. This **product** is complex-linear in each slot, $uv = vu$ and $\overline{uv} = \overline{u}\,\overline{v}$. The product of real elements is a real element.
   - (ii) $N_4(u) = \lVert u\overline{u} \rVert^{1/2}$ is a norm on $\mathbf{H}^1_0(\Omega; \mathbb{C})$, $N_4(\overline{u}) = N_4(u)$, and
     $$
     \begin{gathered}
     \lVert uv \rVert \le N_4(u)N_4(v), \\
     N_4(u)^4 \le K_n\lVert u \rVert^{4-n}\lVert \mathsf{D}u \rVert^n.
     \end{gathered}
     $$
   - (iii) For $y \in \mathbf{L}^2(\Omega; \mathbb{C})$, $y = uv$ exactly when for all $\eta \in C_c^\infty(\Omega; \mathbb{C})$
     $$
     \langle y, J_\Omega\eta \rangle = \langle \mathsf{M}_{\overline{\eta}}u, \overline{v} \rangle.
     $$
   - (iv) Let $N$ be removable in $\Omega$ (possibly empty) and $f, g \in \mathcal{R}^2(\Omega - N; \mathbb{C})$. If $u = J_\Omega f$ and $v = J_\Omega g$, then $fg \in \mathcal{R}^2(\Omega - N; \mathbb{C})$ and $uv = J_\Omega(fg)$. In particular $N_4(u)^4 = \int_{\Omega - N} |f|^4$.
   - (v) If $h : \Omega \to \mathbb{C}$ is continuously differentiable and $h$ and all $\partial_jh$ are bounded, then $\mathsf{M}_h(uv) = (\mathsf{M}_hu)v$.
6. (Triple integrals) For every $j$, $|\langle uv, \mathsf{D}_jz \rangle| \le N_4(u)N_4(v)\lVert \mathsf{D}_jz \rVert$ and
   $$
   \begin{aligned}
   &\langle uv, \mathsf{D}_j\overline{z} \rangle + \langle uz, \mathsf{D}_j\overline{v} \rangle \\
   &\quad + \langle vz, \mathsf{D}_j\overline{u} \rangle = 0.
   \end{aligned}
   $$
   If $u$, $v$, $z$ are real elements, then $\langle uv, \mathsf{D}_jz \rangle + \langle uz, \mathsf{D}_jv \rangle + \langle vz, \mathsf{D}_ju \rangle = 0$.
7. (Compactness) If $(u_m)$ is bounded in $\mathbf{H}^1_0(\Omega; \mathbb{C})$ and converges to $u$ in $\mathbf{L}^2(\Omega; \mathbb{C})$, then $N_4(u_m - u)$ converges to $0$. If the same holds for $(v_m)$ and $v$, then $(u_mv_m)$ converges to $uv$ in $\mathbf{L}^2(\Omega; \mathbb{C})$.
8. (Products of three elements)
   - (i) There is exactly one continuous map $\mathbf{H}^1_0(\Omega; \mathbb{C})^3 \to \mathbf{L}^2(\Omega; \mathbb{C})$ sending $J_\Omega\varphi$, $J_\Omega\psi$, $J_\Omega\chi$ to $J_\Omega(\varphi\psi\chi)$ for all $\varphi, \psi, \chi \in C_c^\infty(\Omega; \mathbb{C})$. Its value is written $uvz$. It is complex-linear in each of the three slots, does not depend on the order of the three elements, and $\overline{uvz} = \overline{u}\,\overline{v}\,\overline{z}$.
   - (ii) $N_6(u) = \lVert u\overline{u}u \rVert^{1/3}$ is a norm on $\mathbf{H}^1_0(\Omega; \mathbb{C})$, $N_6(\overline{u}) = N_6(u)$, and
     $$
     \begin{gathered}
     \lVert uvz \rVert \le N_6(u)N_6(v)N_6(z), \\
     N_6(u)^6 \\
     \le L_n\lVert u \rVert^{6-2n}\lVert \mathsf{D}u \rVert^{2n}.
     \end{gathered}
     $$
     If $n \le 2$, then under the hypotheses of (7) $N_6(u_m - u)$ converges to $0$ as well.
   - (iii) $\langle uvz, w \rangle = \langle uv, \overline{z}w \rangle$. In particular $\langle u\overline{u}u, u \rangle = N_4(u)^4$. For all $\eta \in C_c^\infty(\Omega; \mathbb{C})$, $\langle uvz, J_\Omega\eta \rangle = \langle uv, \mathsf{M}_\eta\overline{z} \rangle$.
   - (iv) If $N$ is removable in $\Omega$ and $f, g, h \in \mathcal{R}^2(\Omega - N; \mathbb{C})$ give $u$, $v$, $z$ in this order, then $fgh \in \mathcal{R}^2(\Omega - N; \mathbb{C})$ and $uvz = J_\Omega(fgh)$. If $uv \in \mathbf{H}^1_0(\Omega; \mathbb{C})$, then $uvz$ is the product in the sense of (5) of $uv$ and $z$.
:::

## 직관

비선형 방정식에는 해와 해의 곱이 나옵니다. 나비에–스토크스 방정식의 대류항은 속도와 속도의 곱이고, 비선형 슈뢰딩거 방정식의 세제곱 항은 셋의 곱입니다. 그런데 $\mathbf{L}^2$의 원소 둘을 곱하면 다시 $\mathbf{L}^2$에 든다는 보장이 없습니다. 에너지가 주는 정보는 함수와 기울기의 제곱적분뿐이므로, 이 둘로 네제곱과 여섯제곱의 적분을 누를 수 있어야 곱에 뜻이 생깁니다.

생각은 한 변수에서 시작합니다. 먼 곳에서 $0$인 함수가 어떤 점에서 크려면 왼쪽에서 올라왔다가 오른쪽으로 내려가야 하고, 그 오르내림은 도함수의 적분이 치릅니다. 그래서 점에서의 값이 적분으로 눌립니다. 두 변수에서는 같은 점을 가로로도 세로로도 지나갑니다. 가로로 누른 것은 세로 좌표만의 함수이고 세로로 누른 것은 가로 좌표만의 함수이므로, 둘의 곱을 적분하면 적분이 둘로 갈라집니다.

차원이 오르면 기울기의 몫이 커집니다. 네제곱의 적분을 누르는 데 기울기가 1차원에서는 한 번, 2차원에서는 두 번, 3차원에서는 세 번 쓰입니다. 시각에 따라 변하는 문제에서 에너지가 알려 주는 것은 보통 기울기의 제곱을 시각으로 적분한 값이 유한하다는 것입니다. 2차원에서는 기울기가 꼭 두 번 나오므로 이 정보로 네제곱까지 누를 수 있고, 3차원에서는 한 번이 남습니다. 나비에–스토크스 방정식의 2차원과 3차원이 갈라지는 까닭이 이 지수에 있습니다.

## 증명

:::idea
$|\varphi|^2$, $|\varphi|^4$, $|\varphi|^3$을 한 좌표로 적분해 점에서의 값을 누르고, 방향마다 얻은 것을 곱해 적분을 갈라냅니다. 원소의 곱은 매끄러운 시험함수에서 정한 것을 조밀한 부분에서 연장합니다. 연장한 곱을 함수의 곱과 견줄 때는 시험함수와의 내적으로 곱을 알아보는 (5)의 (iii)을 씁니다.
:::

:::hint
$|\varphi|^2$은 연속미분가능하고 $|\partial_j|\varphi|^2| \le 2|\varphi||\partial_j\varphi|$입니다. 왼쪽 끝에서 온 적분과 오른쪽 끝에서 온 적분을 평균하면 $2$가 없어집니다.
:::

:::hint
(3)은 $x_3$을 고정한 단면에 (2)를 쓰고, 단면의 $\int |\varphi|^2$을 $x_3$ 방향의 어림으로 한 번 더 누르세요.
:::

:::hint
(4)의 $n = 3$에서는 구하려는 $X = \int |\varphi|^6$이 오른쪽에도 $X^{3/4}$으로 나타납니다. $X$는 유한하므로 나눌 수 있습니다.
:::

:::proof
**준비.** 적분하는 함수는 모두 연속이고 어떤 상자 $[-M, M]^n$ 밖에서 $0$이다. 그런 함수는 그 최댓값과 상자의 지시함수의 곱으로 눌리므로 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)에 의해 좌표 몇 개로 적분한 것은 남은 좌표의 연속함수이고, 역시 어떤 상자 밖에서 $0$이며, 같은 항목의 (2)에 의해 적분은 반복적분과 같다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해 좌표의 순서는 마음대로 정할 수 있다. 코시–슈바르츠 부등식은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1)의 것이다.

$F : \mathbb{R}^n \to \mathbb{R}$가 연속미분가능하고 콤팩트 집합 밖에서 $0$이며, 연속이고 콤팩트 집합 밖에서 $0$인 $G$가 $|\partial_jF| \le G$를 만족한다고 하자. $j$번째 좌표의 직선을 따라 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]를 왼쪽에서 한 번, 오른쪽에서 한 번 쓰면 $|F(x)|$는 $x$의 왼쪽에서의 $G$의 적분 이하이고 오른쪽에서의 적분 이하이다. 둘을 더하면
$$
|F(x)| \le \frac12\int_{\mathbb{R}} G\,dx_j
$$
이다. 오른쪽은 $x$를 지나고 $j$번째 축에 평행한 직선 위의 적분이고 $x_j$에 따라 변하지 않는다. 이것을 **직선 어림**이라 하자.

$|\varphi|^2 = \varphi\overline{\varphi}$는 연속미분가능하고 $\partial_j|\varphi|^2 = 2\operatorname{Re}(\overline{\varphi}\,\partial_j\varphi)$이므로 $|\partial_j|\varphi|^2| \le 2|\varphi||\partial_j\varphi|$이다. 직선 어림에 의해
$$
|\varphi(x)|^2 \le \int_{\mathbb{R}} |\varphi||\partial_j\varphi|\,dx_j
$$
이다. 이 식을 **제곱의 어림**이라 하자.

**(1)** 제곱의 어림과 코시–슈바르츠 부등식에서 첫 식이 나온다. $p \ge 2$이면 모든 점에서
$$
\begin{aligned}
|\varphi|^p &= |\varphi|^2\bigl(|\varphi|^2\bigr)^{p/2-1} \\
&\le |\varphi|^2\bigl(\lVert \varphi \rVert\lVert \varphi' \rVert\bigr)^{p/2-1}
\end{aligned}
$$
이고, 적분하면 둘째 식이다. $p = 2$이면 마지막 인수는 $1$이다.

**(2)** 제곱의 어림을 $j = 1, 2$에 쓰고
$$
\begin{aligned}
a(x_2) &= \int_{\mathbb{R}} |\varphi||\partial_1\varphi|\,dx_1, \\
b(x_1) &= \int_{\mathbb{R}} |\varphi||\partial_2\varphi|\,dx_2
\end{aligned}
$$
라 하면 $|\varphi(x)|^4 \le a(x_2)b(x_1)$이다. 오른쪽은 한 변수의 함수 둘의 곱이므로 반복적분의 (4)에 의해
$$
\begin{aligned}
\int |\varphi|^4 &\le \int_{\mathbb{R}} a \cdot \int_{\mathbb{R}} b \\
&= \int |\varphi||\partial_1\varphi| \cdot \int |\varphi||\partial_2\varphi|
\end{aligned}
$$
이고, 코시–슈바르츠 부등식을 두 번 쓰면 첫 부등식이다. 둘째는 $2st \le s^2 + t^2$이다.

**(3)** 실수 $t$마다 $\varphi_t(x_1, x_2) = \varphi(x_1, x_2, t)$로 두면 $\varphi_t \in C_c^1(\mathbb{R}^2; \mathbb{C})$이다. 제곱의 어림을 $j = 3$에 쓰고 $(x_1, x_2)$로 적분하면 모든 $t$에서
$$
\lVert \varphi_t \rVert^2 \le \int |\varphi||\partial_3\varphi| \le \lVert \varphi \rVert\lVert \partial_3\varphi \rVert
$$
이다. 오른쪽은 $t$에 따라 변하지 않는다. $\varphi_t$에 (2)를 쓰고 $t$로 적분한 뒤 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
&\int |\varphi|^4 \\
&\ \le \int_{\mathbb{R}} \lVert \varphi_t \rVert^2\lVert \partial_1\varphi_t \rVert\lVert \partial_2\varphi_t \rVert\,dt \\
&\ \le \lVert \varphi \rVert\lVert \partial_3\varphi \rVert\int_{\mathbb{R}} \lVert \partial_1\varphi_t \rVert\lVert \partial_2\varphi_t \rVert\,dt \\
&\ \le \lVert \varphi \rVert\lVert \partial_3\varphi \rVert\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert
\end{aligned}
$$
이다. 마지막에는 $\int_{\mathbb{R}} \lVert \partial_j\varphi_t \rVert^2\,dt = \lVert \partial_j\varphi \rVert^2$을 썼다. 첫 비교는 $2st \le s^2 + t^2$이고, 둘째는 [[weighted-am-gm-inequality|산술–기하 평균 부등식]]의 (2)를 세 수 $\lVert \partial_j\varphi \rVert^2$에 쓴
$$
\prod_{j=1}^{3}\lVert \partial_j\varphi \rVert^2 \le \Bigl(\frac{\lVert \partial\varphi \rVert^2}{3}\Bigr)^3
$$
의 제곱근이다.

**(4)** $n = 3$이라 하자. $|\varphi|^4$은 $|\varphi|^2$의 제곱이므로 연속미분가능하고 $|\partial_j|\varphi|^4| \le 4|\varphi|^3|\partial_j\varphi|$이다. 직선 어림에 의해
$$
|\varphi|^4 \le f_j, \quad f_j = 2\int_{\mathbb{R}} |\varphi|^3|\partial_j\varphi|\,dx_j
$$
이고 $f_j$는 $x_j$에 따라 변하지 않는 연속함수이다. 세 식을 곱해 제곱근을 잡으면 $|\varphi|^6 \le (f_1f_2f_3)^{1/2}$이다. $f_1$은 $x_1$에 따라 변하지 않으므로 $x_1$로 적분하고 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
&\int_{\mathbb{R}} (f_1f_2f_3)^{1/2}\,dx_1 \\
&\quad \le f_1^{1/2}\Bigl(\int_{\mathbb{R}} f_2\,dx_1\Bigr)^{1/2} \\
&\qquad \cdot \Bigl(\int_{\mathbb{R}} f_3\,dx_1\Bigr)^{1/2}
\end{aligned}
$$
이다. 오른쪽의 둘째 인수는 $x_3$만의, 셋째 인수는 $x_2$만의 함수이다. $x_2$로 적분하면서 첫째와 셋째 인수에, 이어 $x_3$으로 적분하면서 남은 둘에 코시–슈바르츠 부등식을 쓰면
$$
\int |\varphi|^6 \le \prod_{j=1}^{3}\Bigl(\int_{\mathbb{R}^2} f_j\Bigr)^{1/2}
$$
이다. $\int_{\mathbb{R}^2} f_j$는 $x_j$를 뺀 두 좌표의 적분이고 $2\int |\varphi|^3|\partial_j\varphi|$와 같다. $X = \int |\varphi|^6$으로 두면 이것은 $2X^{1/2}\lVert \partial_j\varphi \rVert$ 이하이므로
$$
X \le 2^{3/2}X^{3/4}\prod_{j=1}^{3}\lVert \partial_j\varphi \rVert^{1/2}
$$
이다. $X = 0$이면 보일 것이 없다. $X > 0$이면 $X$가 유한하므로 $X^{3/4}$으로 나누고 네제곱하면 $X \le 64\prod_j\lVert \partial_j\varphi \rVert^2$이다. 둘째 부등식은 (3)의 마지막 식이다.

$n = 2$라 하자. 실수 $s$에서의 값이 $s|s|^{1/2}$인 함수는 연속미분가능하고 도함수는 $\frac32|s|^{1/2}$이므로, $|\varphi|^3$은 연속미분가능하고
$$
\begin{aligned}
|\partial_j|\varphi|^3| &= \tfrac32|\varphi|\,|\partial_j|\varphi|^2| \\
&\le 3|\varphi|^2|\partial_j\varphi|
\end{aligned}
$$
이다. 직선 어림에 의해 $|\varphi|^3 \le \frac32\int_{\mathbb{R}} |\varphi|^2|\partial_j\varphi|\,dx_j$이다. $j = 1, 2$의 식을 곱해 (2)처럼 적분을 가르면
$$
\begin{aligned}
&\int |\varphi|^6 \\
&\quad \le \tfrac94\int |\varphi|^2|\partial_1\varphi| \cdot \int |\varphi|^2|\partial_2\varphi| \\
&\quad \le \tfrac94\Bigl(\int |\varphi|^4\Bigr)\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert
\end{aligned}
$$
이다. 여기에 (2)를 쓰면 $\frac94\lVert \varphi \rVert^2\lVert \partial_1\varphi \rVert^2\lVert \partial_2\varphi \rVert^2$ 이하이고, $\lVert \partial_1\varphi \rVert\lVert \partial_2\varphi \rVert \le \frac12\lVert \partial\varphi \rVert^2$이므로 둘째 부등식이 나온다.

**연장.** $\mathbf{D} = \{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$라 하자. 이것은 복소수값 𝐋² 과 소볼레프 공간의 (5)에 의해 $\mathbf{H}^1_0(\Omega; \mathbb{C})$의 조밀한 부분공간이고, 같은 항목의 (4)의 (ii)에 의해 $J_\Omega\varphi$가 $\varphi$를 정한다. $Z$가 바나흐 공간이고 $B : \mathbf{D} \times \mathbf{D} \to Z$가 두 자리에서 각각 선형이며 $\lVert B(x, y) \rVert \le C\lVert x \rVert_{\mathbf{H}^1}\lVert y \rVert_{\mathbf{H}^1}$이라 하자. 그러면 $B$는 $\mathbf{H}^1_0(\Omega; \mathbb{C})$의 두 벌의 곱에서 $Z$로의 연속 사상으로 정확히 한 가지로 연장되고, 연장은 두 자리에서 각각 선형이며 같은 부등식을 만족한다.

$y \in \mathbf{D}$를 고정하면 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $B(\cdot, y)$는 작용소 노름이 $C\lVert y \rVert_{\mathbf{H}^1}$ 이하인 $B_y \in \mathscr{L}(\mathbf{H}^1_0(\Omega; \mathbb{C}), Z)$로 연장된다. 연장의 유일성에 의해 $y$를 $B_y$로 보내는 사상은 선형이다. [[space-of-bounded-operators|유계 작용소의 공간]]의 (5)에 의해 $\mathscr{L}(\mathbf{H}^1_0(\Omega; \mathbb{C}), Z)$는 바나흐 공간이므로 이 사상도 $\mathbf{H}^1_0(\Omega; \mathbb{C})$로 연장된다. $y$의 상을 $x$에서 계산한 값이 구하는 연장이다. 두 자리에서 선형이고 위의 부등식을 만족하므로 연속이다. $\mathbf{D} \times \mathbf{D}$가 조밀하므로 연속인 연장은 하나뿐이다. 이것을 **쌍선형 연장**이라 하자.

**(5)** $\varphi \in C_c^\infty(\Omega; \mathbb{C})$에 대하여 $|\varphi|_4 = \bigl(\int_\Omega |\varphi|^4\bigr)^{1/4}$으로 쓰자. (1)의 $p = 4$인 경우와 (2), (3)은
$$
|\varphi|_4^4 \le K_n\lVert J_\Omega\varphi \rVert^{4-n}\lVert \mathsf{D}J_\Omega\varphi \rVert^n
$$
이라는 것이고, $K_n \le 1$이므로 $|\varphi|_4 \le \lVert J_\Omega\varphi \rVert_{\mathbf{H}^1}$이다. 코시–슈바르츠 부등식에 의해
$$
\lVert J_\Omega(\varphi\psi) \rVert^2 = \int_\Omega |\varphi|^2|\psi|^2 \le |\varphi|_4^2\,|\psi|_4^2
$$
이다. 따라서 $J_\Omega\varphi$와 $J_\Omega\psi$를 $J_\Omega(\varphi\psi)$로 보내는 사상에 쌍선형 연장을 쓸 수 있다. 이것이 (i)의 사상이다. $uv = vu$와 $\overline{uv} = \overline{u}\,\overline{v}$는 양쪽이 연속이고 $\mathbf{D}$에서 성립하므로 모든 원소에서 성립한다. $\overline{u} = u$이고 $\overline{v} = v$이면 $\overline{uv} = uv$이다.

*(ii)의 부등식.* $N_4(J_\Omega\varphi)^2 = \lVert J_\Omega(|\varphi|^2) \rVert = |\varphi|_4^2$이다. (ii)의 두 부등식의 양쪽은 원소의 연속함수이고 $\mathbf{D}$에서 성립하므로 모든 원소에서 성립한다. $N_4(\overline{u}) = N_4(u)$와 $N_4(\alpha u) = |\alpha|N_4(u)$는 정의에서 나온다. $(u + v)(\overline{u} + \overline{v})$를 펼치고 첫 부등식을 네 항에 쓰면
$$
\begin{aligned}
&N_4(u + v)^2 \\
&\ \le N_4(u)^2 + 2N_4(u)N_4(v) \\
&\quad + N_4(v)^2 \\
&\ = \bigl(N_4(u) + N_4(v)\bigr)^2
\end{aligned}
$$
이다. $N_4(u) = 0$이면 $u = 0$이라는 것은 (iii) 뒤에 보인다.

*(iii).* $u = J_\Omega\varphi$, $v = J_\Omega\psi$이면
$$
\begin{aligned}
\langle J_\Omega(\varphi\psi), J_\Omega\eta \rangle &= \int_\Omega \varphi\psi\,\overline{\eta} \\
&= \langle J_\Omega(\overline{\eta}\varphi), J_\Omega\overline{\psi} \rangle
\end{aligned}
$$
이고 오른쪽은 $\langle \mathsf{M}_{\overline{\eta}}u, \overline{v} \rangle$이다. 양쪽이 $u$와 $v$의 연속함수이므로 모든 원소에서 $\langle uv, J_\Omega\eta \rangle = \langle \mathsf{M}_{\overline{\eta}}u, \overline{v} \rangle$이다. $y$가 같은 식을 만족하면 $y - uv$는 모든 $J_\Omega\eta$와 직교하고, 복소수값 𝐋² 과 소볼레프 공간의 (5)의 (iii)에 의해 $y = uv$이다.

*$N_4$가 노름인 것.* $N_4(u) = 0$이면 $u\overline{u} = 0$이고, (iii)을 $v = \overline{u}$에 쓰면 모든 $\eta \in C_c^\infty(\Omega; \mathbb{C})$에서 $\langle \mathsf{M}_{\overline{\eta}}u, u \rangle = 0$이다. $\varepsilon > 0$이라 하자. $\lVert u - J_\Omega\varphi \rVert < \varepsilon$인 $\varphi \in C_c^\infty(\Omega; \mathbb{C})$가 있고, $\varphi$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. [[smooth-bump-functions|매끄러운 범프 함수]]의 (4)에 의해 $K$에서 $1$이고 값이 $[0, 1]$에 드는 $\eta \in C_c^\infty(\Omega)$가 있다. $\eta\varphi = \varphi$이므로 $u - \mathsf{M}_\eta u = \mathsf{M}_{1-\eta}(u - J_\Omega\varphi)$이고 그 노름은 $\varepsilon$보다 작다. 따라서
$$
\lVert u \rVert^2 = \langle u - \mathsf{M}_\eta u, u \rangle \le \varepsilon\lVert u \rVert
$$
이고, $\varepsilon$은 아무 양수이므로 $u = 0$이다.

*(iv).* $fg$는 $\Omega - N$에서 상자마다 적분가능하다. $K$가 $\Omega - N$에 포함되는 콤팩트 집합이면 위에서처럼 $K$에서 $1$이고 값이 $[0, 1]$에 드는 $\zeta \in C_c^\infty(\Omega - N)$가 있다. $f$와 $g$는 콤팩트 집합 위에서 유계이므로 $\zeta fg$는 콤팩트 집합 밖에서 $0$인 유계 함수이고 $\mathcal{R}^2(\Omega - N; \mathbb{C})$의 원소이다. $\zeta$를 $0$으로 늘인 함수는 $C_c^\infty(\Omega)$의 원소이고 실수값이므로, $\eta \in C_c^\infty(\Omega; \mathbb{C})$이면 (iii)에 의해
$$
\begin{aligned}
\langle \mathsf{M}_\zeta(uv), J_\Omega\eta \rangle &= \langle uv, J_\Omega(\zeta\eta) \rangle \\
&= \langle J_\Omega(\zeta\overline{\eta}f), J_\Omega\overline{g} \rangle \\
&= \int_{\Omega - N} \zeta fg\,\overline{\eta}
\end{aligned}
$$
이다. 이것은 $\langle J_\Omega(\zeta fg), J_\Omega\eta \rangle$이므로 $\mathsf{M}_\zeta(uv) = J_\Omega(\zeta fg)$이다. 그러므로 $\Omega - N$의 정해진 소진열의 각 항 $K$에서
$$
\begin{aligned}
\int_K |fg|^2 &\le \int_{\Omega - N} |\zeta fg|^2 \\
&= \lVert \mathsf{M}_\zeta(uv) \rVert^2 \le \lVert uv \rVert^2
\end{aligned}
$$
이고, [[integral-on-an-open-set|열린집합 위의 적분]]의 (3)의 (i)에 의해 $\int_{\Omega - N} |fg|^2 \le \lVert uv \rVert^2 < \infty$이다. 곧 $fg \in \mathcal{R}^2(\Omega - N; \mathbb{C})$이다. 모든 $\eta$에서
$$
\begin{aligned}
\langle J_\Omega(fg), J_\Omega\eta \rangle &= \int_{\Omega - N} fg\,\overline{\eta} \\
&= \langle \mathsf{M}_{\overline{\eta}}u, \overline{v} \rangle
\end{aligned}
$$
이므로 (iii)에 의해 $J_\Omega(fg) = uv$이다. $g = \overline{f}$로 두면 $N_4(u)^4 = \int_{\Omega - N} |f|^4$이다.

*(v).* 복소수값 𝐋² 과 소볼레프 공간의 (7)의 (iv)에 의해 $\mathsf{M}_h$는 $\mathbf{H}^1_0(\Omega; \mathbb{C})$를 자신으로 보내는 유계 작용소이므로 양쪽은 $u$, $v$의 연속함수이다. $u = J_\Omega\varphi$, $v = J_\Omega\psi$이면 (iv)에 의해 양쪽이 $J_\Omega(h\varphi\psi)$이다.

**(6)** 부등식은 코시–슈바르츠 부등식과 (5)의 (ii)이다. $u$, $v$, $z$를 주는 함수가 $\varphi, \psi, \chi \in C_c^\infty(\Omega; \mathbb{C})$이면 $\mathsf{D}_j\overline{z} = J_\Omega(\overline{\partial_j\chi})$이므로 왼쪽의 세 항의 합은
$$
\begin{aligned}
&\int_\Omega \bigl(\varphi\psi\,\partial_j\chi + \varphi\chi\,\partial_j\psi + \psi\chi\,\partial_j\varphi\bigr) \\
&\quad = \int_\Omega \partial_j(\varphi\psi\chi) = 0
\end{aligned}
$$
이다. 마지막은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (5)이다. 왼쪽은 $u$, $v$, $z$의 연속함수이므로 모든 원소에서 $0$이다. 실수인 원소는 켤레와 같다.

**(7)** $4 - n \ge 1$이고 $\lVert \mathsf{D}(u_m - u) \rVert$는 유계이므로
$$
\begin{aligned}
&N_4(u_m - u)^4 \\
&\quad \le K_n\lVert u_m - u \rVert^{4-n}\lVert \mathsf{D}(u_m - u) \rVert^n
\end{aligned}
$$
의 오른쪽은 $0$으로 수렴한다. $N_4(v_m)$은 (5)의 (ii)에 의해 유계이고
$$
\begin{aligned}
&\lVert u_mv_m - uv \rVert \\
&\quad \le N_4(u_m - u)N_4(v_m) \\
&\qquad + N_4(u)N_4(v_m - v)
\end{aligned}
$$
이므로 나머지가 나온다.

**(8)** $|\varphi|_6 = \bigl(\int_\Omega |\varphi|^6\bigr)^{1/6}$으로 쓰자. (1)의 $p = 6$인 경우와 (4)는
$$
|\varphi|_6^6 \le L_n\lVert J_\Omega\varphi \rVert^{6-2n}\lVert \mathsf{D}J_\Omega\varphi \rVert^{2n}
$$
이라는 것이므로 $|\varphi|_6 \le L_n^{1/6}\lVert J_\Omega\varphi \rVert_{\mathbf{H}^1}$이다. $\varphi, \psi, \chi \in C_c^\infty(\Omega; \mathbb{C})$에 대하여
$$
\lVert J_\Omega(\varphi\psi\chi) \rVert \le |\varphi|_6\,|\psi|_6\,|\chi|_6
$$
임을 보인다. 오른쪽이 $0$이면 셋 가운데 하나가 영함수이다. 아니면 각 함수를 상수로 나누어 $|\varphi|_6 = |\psi|_6 = |\chi|_6 = 1$로 둘 수 있고, 산술–기하 평균 부등식에 의해
$$
|\varphi|^2|\psi|^2|\chi|^2 \le \tfrac13\bigl(|\varphi|^6 + |\psi|^6 + |\chi|^6\bigr)
$$
이므로 적분이 $1$ 이하이다.

(i) $\psi$와 $\chi$를 고정하면 $J_\Omega\varphi$를 $J_\Omega(\varphi\psi\chi)$로 보내는 사상은 $\mathscr{L}(\mathbf{H}^1_0(\Omega; \mathbb{C}), \mathbf{L}^2(\Omega; \mathbb{C}))$의 원소로 연장된다. 이 원소는 $J_\Omega\psi$와 $J_\Omega\chi$에 대하여 각각 선형이고 작용소 노름이 $L_n^{1/2}\lVert J_\Omega\psi \rVert_{\mathbf{H}^1}\lVert J_\Omega\chi \rVert_{\mathbf{H}^1}$ 이하이므로 쌍선형 연장을 쓸 수 있다. 얻은 사상은 세 자리에서 각각 선형이고 $\lVert uvz \rVert \le L_n^{1/2}\lVert u \rVert_{\mathbf{H}^1}\lVert v \rVert_{\mathbf{H}^1}\lVert z \rVert_{\mathbf{H}^1}$이므로 연속이다. 유일성, 순서, 켤레에 관한 말은 $\mathbf{D}$가 조밀하다는 것에서 나온다.

(iii) $u$, $v$, $z$, $w$를 주는 함수가 $\varphi, \psi, \chi, \theta \in C_c^\infty(\Omega; \mathbb{C})$이면 $\langle uvz, w \rangle = \int_\Omega \varphi\psi\chi\overline{\theta} = \langle uv, \overline{z}w \rangle$이고, $w$의 자리에 $J_\Omega\eta$를 두면 $\overline{z}w = J_\Omega(\eta\overline{\chi}) = \mathsf{M}_\eta\overline{z}$이다. 두 식의 양쪽은 원소의 연속함수이므로 모든 원소에서 성립한다. $v = \overline{u}$, $z = w = u$로 두면 $\langle u\overline{u}u, u \rangle = \lVert u\overline{u} \rVert^2 = N_4(u)^4$이다.

(ii) $N_6(J_\Omega\varphi) = |\varphi|_6$이므로 두 부등식은 $\mathbf{D}$에서 성립하고, 연속성에 의해 모든 원소에서 성립한다. $\overline{u\overline{u}u} = \overline{u}u\overline{u}$이므로 $N_6(\overline{u}) = N_6(u)$이다. $x = u + v$에 대하여 $x\overline{x}x$를 여덟 항으로 펼치고 첫 부등식을 쓰면 $N_6(x)^3 \le (N_6(u) + N_6(v))^3$이다. $N_6(u) = 0$이면 $u\overline{u}u = 0$이므로 (iii)에 의해 $N_4(u) = 0$이고 $u = 0$이다. $n \le 2$이면 $6 - 2n \ge 2$이므로 (7)의 첫 논증이 $N_6$에서도 성립한다.

(iv) (5)의 (iv)에 의해 $uv = J_\Omega(fg)$이고 $fg \in \mathcal{R}^2(\Omega - N; \mathbb{C})$이다. (iii)에 의해 모든 $\eta \in C_c^\infty(\Omega; \mathbb{C})$에서
$$
\begin{aligned}
\langle uvz, J_\Omega\eta \rangle &= \langle J_\Omega(fg), J_\Omega(\eta\overline{h}) \rangle \\
&= \int_{\Omega - N} fgh\,\overline{\eta}
\end{aligned}
$$
이다. (5)의 (iv)의 증명에서 $uv$와 $fg$를 $uvz$와 $fgh$로 바꾸면 $\mathsf{M}_\zeta(uvz) = J_\Omega(\zeta fgh)$, $fgh \in \mathcal{R}^2(\Omega - N; \mathbb{C})$, $uvz = J_\Omega(fgh)$를 차례로 얻는다. $uv \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이면 (5)의 (iii)에 의해 $uv$와 $z$의 곱과 $J_\Omega\eta$의 내적은 $\langle \mathsf{M}_{\overline{\eta}}(uv), \overline{z} \rangle = \langle uv, \mathsf{M}_\eta\overline{z} \rangle$이고, 이것은 (iii)의 $\langle uvz, J_\Omega\eta \rangle$이다.
:::

## 예시와 반례

:::example[지수는 늘이기가 정한다]
$\varphi \in C_c^1(\mathbb{R}^n; \mathbb{C})$가 영함수가 아니고 $s > 0$일 때 $\varphi_s(x) = \varphi(sx)$라 합시다. 변수를 바꾸면
$$
\begin{gathered}
\int |\varphi_s|^4 = s^{-n}\int |\varphi|^4, \\
\lVert \varphi_s \rVert^2 = s^{-n}\lVert \varphi \rVert^2, \\
\lVert \partial\varphi_s \rVert^2 = s^{2-n}\lVert \partial\varphi \rVert^2
\end{gathered}
$$
입니다. $\int |\varphi|^4 \le C\lVert \varphi \rVert^a\lVert \partial\varphi \rVert^{4-a}$이 모든 $\varphi_s$에서 성립하려면 양쪽의 $s$의 지수가 같아야 하고, 그 조건은 $a = 4 - n$입니다. $\lVert \varphi \rVert$와 $\lVert \partial\varphi \rVert$의 거듭제곱의 곱으로 누르는 한, 지수는 (1)–(3)의 것뿐입니다.
:::

:::example[가우스 함수에서의 값]
$n = 3$이고 $f(x) = e^{-\pi\lVert x \rVert^2}$이라 합시다. $J_{\mathbb{R}^3}f \in \mathbf{H}^1(\mathbb{R}^3; \mathbb{C}) = \mathbf{H}^1_0(\mathbb{R}^3; \mathbb{C})$이고
$$
\begin{gathered}
\lVert f \rVert^2 = 2^{-3/2}, \quad \lVert \partial_jf \rVert^2 = \pi\,2^{-3/2}, \\
\int f^4 = \tfrac18
\end{gathered}
$$
입니다. (3)의 오른쪽은 $\pi^{3/2}/8$이고 왼쪽의 $\pi^{3/2}$배, 약 $5.57$배입니다. 이 증명은 가장 좋은 상수를 찾지 않습니다.
:::

:::example[한 변수에서 등호가 되는 원소]
$n = 1$이고 $f(x) = e^{-|x|}$이면 $\lVert f \rVert = \lVert f' \rVert = 1$이고 $f(0)^2 = 1$입니다. $f$는 $0$에서 미분가능하지 않고 콤팩트 집합 밖에서 $0$도 아니지만 $C_c^1(\mathbb{R})$의 함수로 얼마든지 가깝게 어림할 수 있는 원소를 줍니다. 그래서 (1)의 첫 부등식에서 오른쪽에 $1$보다 작은 상수를 곱할 수는 없습니다.
:::

:::counterexample[경계에서 0 이 아닌 원소]
$n$이 $2$나 $3$이고 $\Omega$가 유계이며 공집합이 아니라 합시다. 상수함수 $1$은 $\mathbf{H}^1(\Omega)$의 원소를 주고 $\int_\Omega 1^4 > 0$이지만 기울기는 $0$입니다. 따라서 (2)–(4)처럼 오른쪽에 기울기가 인수로 있는 부등식은 $\mathbf{H}^1(\Omega)$ 전체에서는 어떤 상수로도 성립하지 않습니다. 이 원소는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (7)에 의해 $\mathbf{H}^1_0(\Omega)$에 들지 않습니다.
:::

:::counterexample[3차원의 여섯제곱에는 콤팩트성이 없다]
$n = 3$이고 $\Omega = B(0, 1)$이라 합시다. 영함수가 아닌 $\varphi \in C_c^\infty(\Omega)$를 $0$으로 늘이고 자연수 $m$마다 $\varphi_m(x) = m^{1/2}\varphi(mx)$로 두면
$$
\begin{gathered}
\lVert \partial\varphi_m \rVert = \lVert \partial\varphi \rVert, \\
\lVert \varphi_m \rVert = m^{-1}\lVert \varphi \rVert, \\
\int |\varphi_m|^6 = \int |\varphi|^6
\end{gathered}
$$
입니다. 이 함수들이 주는 원소는 $\mathbf{H}^1_0(\Omega)$에서 유계이고 $\mathbf{L}^2(\Omega)$에서 $0$으로 수렴하지만 $N_6$은 일정합니다. (8)의 (ii)에서 $n \le 2$라는 조건을 지울 수 없습니다. 네제곱은 (7)에 의해 $0$으로 수렴합니다.
:::

:::counterexample[곱이 다시 𝐇¹₀ 에 들지 않을 수 있다]
$n = 3$이고 $\Omega = B(0, 1)$이라 합시다. 원점을 중심으로 하는 작은 공에서 $1$인 $\eta \in C_c^\infty(\Omega)$를 잡고 $x \ne 0$에서 $f(x) = \eta(x)\lVert x \rVert^{-3/8}$으로 둡니다. 원점 가까이에서 $f^2$의 크기는 $\lVert x \rVert^{-3/4}$, $f$의 기울기의 제곱은 $\lVert x \rVert^{-11/4}$에 비례하므로 둘 다 적분이 유한하고, [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 (3)에 의해 $u = J_\Omega f$는 $\mathbf{H}^1(\Omega)$의 원소입니다. 콤팩트 집합 밖에서 $0$이므로 $\mathbf{H}^1_0(\Omega)$의 원소입니다. $N = \{0\}$으로 (5)의 (iv)를 쓰면 $u^2 = J_\Omega(f^2)$이고 이것은 $\mathbf{L}^2(\Omega)$의 원소입니다. 그러나 $f^2$의 기울기의 제곱은 $\lVert x \rVert^{-7/2}$에 비례하고 그 적분은 무한입니다. $\Omega - \{0\}$에서 보면 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (ii)에 의해 $u^2$은 $\mathbf{H}^1(\Omega)$의 원소가 아닙니다. 그래서 (8)에서는 셋의 곱을 둘의 곱을 되풀이하지 않고 따로 정했습니다.
:::

:::remark[유계인 영역에서 수렴하는 부분열]
$\Omega$가 유계이면 [[rellich-theorem|렐리히 정리]]에 의해 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$는 [[compact-operator|콤팩트 작용소]]이고 복소화도 그렇습니다. 그래서 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서 유계인 수열을 다룰 때 $\mathbf{L}^2$에서의 수렴을 먼저 얻고 (7)로 곱의 수렴을 얻는 순서로 쓸 수 있습니다. (7) 자신은 $\Omega$가 유계라는 것을 쓰지 않습니다.
:::

## 확인 질문

:::check[φ 가 영함수이면 부등식들은 무엇을 말하는가?]
모든 적분이 $0$이므로 $0 \le 0$입니다. $p = 2$인 (1)에서는 $\lVert \varphi' \rVert^0 = 1$로 읽고 $0 \le 0^2 \cdot 1$입니다. (4)의 $n = 3$의 증명에서는 이 경우를 따로 떼어 $X^{3/4}$으로 나누었습니다.
:::

:::check[실수인 원소에서 N₄ 의 정의에 켤레가 필요한가?]
필요하지 않습니다. $\overline{u} = u$이므로 $N_4(u) = \lVert u^2 \rVert^{1/2}$입니다. 복소수값에서도 $\lVert uu \rVert = \lVert u\overline{u} \rVert$입니다. 함수에서는 $|\varphi^2| = |\varphi|^2$이라서 그렇고, 두 쪽이 연속이므로 모든 원소에서 같습니다. 켤레를 쓴 것은 $u\overline{u}$가 함수의 $|\varphi|^2$에 해당하는 원소라서입니다.
:::

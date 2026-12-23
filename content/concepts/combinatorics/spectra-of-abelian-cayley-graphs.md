---
title: 아벨군의 케일리 그래프의 스펙트럼
title_en: Spectra of Cayley Graphs of Abelian Groups
aliases: [아벨군의 케일리 그래프의 고윳값, 지표합으로 쓴 고윳값, 순환 그래프의 고윳값, 순환행렬의 고윳값, eigenvalues of abelian Cayley graphs, circulant graph]
kind: theorem
field: combinatorics
msc: ["05C50", "05C25", "20K01"]
level: undergrad
summary: 유한 아벨군 위의 케일리 그래프에서는 군의 지표가 모두 인접 사상의 고유함수이고, 고윳값은 그 지표의 값을 연결 집합 위에서 더한 수이다. 지표의 개수가 군의 원소의 개수와 같으므로 이것으로 고윳값이 모두 나온다. 군 위의 무게로 넓혀 증명하고, 법 n 의 덧셈군과 두 군의 직곱에서 식을 적는다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, cartesian-product, real-number-arithmetic, order-properties-of-reals, absolute-value, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, group, group-homomorphism, integers-modulo-n, number-groups, external-direct-product, symmetric-group, cycle-permutation, sums-over-a-finite-group, complex-field, complex-conjugate, modulus-of-complex-number, square-root-exists, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, roots-of-unity, function-space-on-a-finite-set, span-and-independence-over-a-field, orthogonality-in-complex-inner-product-space, class-function, characters-of-finite-abelian-groups, representation-examples, linear-characters, dual-group-of-finite-abelian-group, orthogonality-of-characters-of-abelian-groups, graph, bipartite-graph, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter, spectra-of-complete-graphs-and-complements, cartesian-product-of-graphs, hypercube-graph, cayley-graph]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "9절 Eigenvalue computations 의 Cayley graphs of abelian groups: Theorem 9.1, Example 9.2, 9.3, p.52"
    checked: original
    note: "Theorem 9.1 이 (3)의 (ii)이고, 증명의 길(지표가 고유함수이고 지표들이 서로 직교하며 개수가 |G| 이다)도 출처의 것이다. 출처는 S 가 군을 생성한다고 가정하고, 이 항목은 그 가정을 쓰지 않으며 군 위의 무게로 넓혀 진술한다. Example 9.2 는 (4)에서 S = {[1], [−1]} 로 둔 것이고, Example 9.3 의 초입방체는 확인 질문 '$H = \\mathbb{Z}_2 \\times \\mathbb{Z}_2$이고 $S = \\{([1], [0]), ([0], [1])\\}$일 때 네 고윳값은?'이 가장 작은 경우를 다룬다."
  - ref: richey-shutty-stover-alon-boppana
    loc: "1 Introduction, Theorem 1.5 와 그 뒤 문단, p.4; 부록의 목록, pp.21–22"
    checked: original
    note: "바그너 그래프가 ℤ₈ 과 {±1, 4} 의 케일리 그래프라고 적는다. 예시 '마주 보는 점도 이은 팔각형'이 이 그래프이다. p.22 는 그 고윳값의 하나인 −1 − √2 를 한 번만 적고 다른 자리에 −1 + √2 를 세 번째로 인쇄했는데, 이 항목의 계산으로는 둘이 두 번씩이고 그래야 합이 0 이다. p.21 의 삼각기둥의 고윳값 3, 1, 0, 0, −2, −2 는 반례 '아벨군이 아닌 군에서 1차원 지표만 쓰면'의 그래프의 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
케일리 그래프 $\operatorname{Cay}(H, S)$, 군 위의 무게 $a^c$, 복소숫값 함수로 넓힌 인접 사상 $\mathrm{M}_a^{\mathbb{C}}$는 [[cayley-graph|케일리 그래프]], $a^G$, $\mathrm{M}_a$, $\mathrm{L}_a$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], 늘어놓은 것이라는 말은 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 것이다. 유한 아벨군 $H$의 1차원 지표 전체의 집합 $\widehat{H}$와 상수함수 $u_H$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]], $\iota : \mathbb{R} \to \mathbb{C}$와 $\operatorname{Re}$는 [[complex-field|복소수체]], $\cos$과 $\pi$는 [[cosine-and-sine|코사인과 사인]]과 [[definition-of-pi|원주율]], 두 군의 직곱은 [[external-direct-product|두 군의 직곱]]의 것이다.

$H$가 유한 아벨군이고, 함수 $c : H \to \mathbb{R}$가 모든 $h \in H$에서 $c(h^{-1}) = c(h)$라 하자. $\psi \in \widehat{H}$마다 실수
$$
\theta_\psi = \sum_{h \in H} c(h) \operatorname{Re} \psi(h)
$$
를 둔다. 다음이 성립한다.

1. (지표는 고유함수이다) $\iota(\theta_\psi) = \sum_{h \in H} \iota(c(h))\, \psi(h)$이고
   $$
   \mathrm{M}_{a^c}^{\mathbb{C}} \psi = \iota(\theta_\psi)\, \psi
   $$
   이다. $\overline{\psi}$를 값이 $\overline{\psi(h)}$인 지표라 하면 $\theta_{\overline{\psi}} = \theta_\psi$이다.
2. (모든 고윳값) $\mathrm{M}_{a^c}$의 크기순 고윳값은 $\theta_\psi$($\psi \in \widehat{H}$)를 늘어놓은 것이다. $\mathrm{L}_{a^c}$의 크기순 고윳값은 $\theta_{u_H} - \theta_\psi$($\psi \in \widehat{H}$)를 늘어놓은 것이고, 여기서 $\theta_{u_H} = \sum_{h \in H} c(h)$이다.
3. (케일리 그래프) $S \subseteq H$가 항등원을 품지 않고 역원에 닫혀 있으며 $c = e_S$라 하자.
   - (i) $\theta_\psi = \sum_{s \in S} \operatorname{Re} \psi(s)$이고 $|\theta_\psi| \le |S| = \theta_{u_H}$이다. $\theta_\psi = |S|$인 것은 정확히 모든 $s \in S$에서 $\psi(s) = 1$일 때이다.
   - (ii) $\operatorname{Cay}(H, S)$의 크기순 고윳값은 $\theta_\psi$($\psi \in \widehat{H}$)를 늘어놓은 것이다.
4. (법 $n$의 덧셈군) $n$이 자연수이고 $H = \mathbb{Z}_n$이면, $\mathrm{M}_{a^c}$의 크기순 고윳값은 $0 \le k \le n - 1$인 정수 $k$에 대한
   $$
   \sum_{j=0}^{n-1} c([j]) \cos(2\pi jk / n)
   $$
   를 늘어놓은 것이다.
5. (두 군의 직곱) $H = H_1 \times H_2$이고 $H_1$, $H_2$가 유한 아벨군이라 하자. $\psi_1 \in \widehat{H_1}$, $\psi_2 \in \widehat{H_2}$일 때 $(h_1, h_2)$에서의 값이 $\psi_1(h_1) \psi_2(h_2)$인 함수는 $\widehat{H}$의 원소이고, $(\psi_1, \psi_2)$에 이 함수를 대응시키는 함수 $\widehat{H_1} \times \widehat{H_2} \to \widehat{H}$는 전단사이다. 따라서 $\mathrm{M}_{a^c}$의 크기순 고윳값은 $(\psi_1, \psi_2) \in \widehat{H_1} \times \widehat{H_2}$에 대한
   $$
   \begin{aligned}
   &\sum_{(h_1, h_2) \in H} c(h_1, h_2) \\
   &\qquad \cdot \operatorname{Re}\bigl(\psi_1(h_1) \psi_2(h_2)\bigr)
   \end{aligned}
   $$
   를 늘어놓은 것이다.
:::

:::english
The Cayley graph $\operatorname{Cay}(H, S)$, the weight $a^c$ on a group, and the adjacency operator $\mathrm{M}_a^{\mathbb{C}}$ extended to complex-valued functions are those of the entry on Cayley graphs; $a^G$, $\mathrm{M}_a$, $\mathrm{L}_a$ are those of the entry on the two operators defined by a symmetric weight; the word listing is that of the entry on the spectra of complete graphs and complements. The set $\widehat{H}$ of all one-dimensional characters of a finite abelian group $H$ and the constant function $u_H$ are those of the entry on the character group of a finite abelian group; $\iota : \mathbb{R} \to \mathbb{C}$, $\operatorname{Re}$, $\cos$, $\pi$ and the direct product of two groups are as in the entries on those notions.

Let $H$ be a finite abelian group and let $c : H \to \mathbb{R}$ be a function with $c(h^{-1}) = c(h)$ for every $h \in H$. For each $\psi \in \widehat{H}$ put
$$
\theta_\psi = \sum_{h \in H} c(h) \operatorname{Re} \psi(h),
$$
a real number. The following hold.

1. (Characters are eigenfunctions) We have $\iota(\theta_\psi) = \sum_{h \in H} \iota(c(h))\, \psi(h)$ and
   $$
   \mathrm{M}_{a^c}^{\mathbb{C}} \psi = \iota(\theta_\psi)\, \psi.
   $$
   If $\overline{\psi}$ denotes the character with values $\overline{\psi(h)}$, then $\theta_{\overline{\psi}} = \theta_\psi$.
2. (All eigenvalues) The ordered eigenvalues of $\mathrm{M}_{a^c}$ are a listing of the $\theta_\psi$ ($\psi \in \widehat{H}$). The ordered eigenvalues of $\mathrm{L}_{a^c}$ are a listing of the numbers $\theta_{u_H} - \theta_\psi$ ($\psi \in \widehat{H}$), where $\theta_{u_H} = \sum_{h \in H} c(h)$.
3. (Cayley graphs) Let $S \subseteq H$ not contain the identity and be closed under inverses, and let $c = e_S$.
   - (i) We have $\theta_\psi = \sum_{s \in S} \operatorname{Re} \psi(s)$ and $|\theta_\psi| \le |S| = \theta_{u_H}$. Moreover $\theta_\psi = |S|$ exactly when $\psi(s) = 1$ for every $s \in S$.
   - (ii) The ordered eigenvalues of $\operatorname{Cay}(H, S)$ are a listing of the $\theta_\psi$ ($\psi \in \widehat{H}$).
4. (The additive group modulo $n$) If $n$ is a natural number and $H = \mathbb{Z}_n$, then the ordered eigenvalues of $\mathrm{M}_{a^c}$ are a listing of the numbers
   $$
   \sum_{j=0}^{n-1} c([j]) \cos(2\pi jk / n)
   $$
   for the integers $k$ with $0 \le k \le n - 1$.
5. (Direct products of two groups) Let $H = H_1 \times H_2$, where $H_1$ and $H_2$ are finite abelian groups. For $\psi_1 \in \widehat{H_1}$ and $\psi_2 \in \widehat{H_2}$, the function whose value at $(h_1, h_2)$ is $\psi_1(h_1) \psi_2(h_2)$ is an element of $\widehat{H}$, and the function $\widehat{H_1} \times \widehat{H_2} \to \widehat{H}$ assigning this function to $(\psi_1, \psi_2)$ is a bijection. Hence the ordered eigenvalues of $\mathrm{M}_{a^c}$ are a listing of the numbers
   $$
   \begin{aligned}
   &\sum_{(h_1, h_2) \in H} c(h_1, h_2) \\
   &\qquad \cdot \operatorname{Re}\bigl(\psi_1(h_1) \psi_2(h_2)\bigr)
   \end{aligned}
   $$
   for $(\psi_1, \psi_2) \in \widehat{H_1} \times \widehat{H_2}$.
:::

## 직관

케일리 그래프에서 $x$의 이웃은 $xs$입니다. 함수 $\psi$가 곱을 곱으로 보내면 이웃에서의 값 $\psi(xs) = \psi(x)\psi(s)$에서 $\psi(x)$가 공통 인수로 빠져나오고, 남는 것은 $x$와 무관한 $\psi(s)$들의 합입니다. 고윳값을 구하는 일이 지표의 값을 몇 개 더하는 일로 바뀝니다.

빠뜨린 고유함수가 있는지는 개수로 확인합니다. 유한 아벨군의 지표는 군의 원소만큼 있고 서로 직교하므로, 함수의 공간을 채우기에 꼭 맞습니다. 지표 $\psi$ 자신은 그래프와 무관하다는 점도 눈여겨보십시오. 같은 군에서 $S$를 바꾸면 고윳값은 달라지지만 고유함수로 된 기저는 그대로 쓸 수 있습니다.

## 증명

:::idea
$\mathrm{M}_{a^c}^{\mathbb{C}}$를 군의 합으로 쓰고 $\psi(xh) = \psi(x)\psi(h)$를 넣는다. 지표들의 직교에서 일차독립을 얻고, 개수가 $|H|$라는 것에서 고윳값이 이것뿐임을 얻는다.
:::

:::hint
$\sum_h \iota(c(h)) \psi(h)$에서 $h$를 $h^{-1}$로 바꾸어 이 합이 자신의 켤레와 같다는 것을 보이십시오.
:::

:::hint
(3)의 (i)에서는 $|\psi(s)| = 1$이므로 $\operatorname{Re} \psi(s) \le 1$입니다. 등호는 언제 성립합니까?
:::

:::proof
**(1).** $\eta = \sum_{h \in H} \iota(c(h)) \psi(h)$라 하자. $\psi(h^{-1}) = \overline{\psi(h)}$이고 $c(h^{-1}) = c(h)$이므로, $h$를 $h^{-1}$로 바꾸어 더하면([[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (2)) $\eta = \sum_h \iota(c(h)) \overline{\psi(h)} = \overline{\eta}$이다. 따라서 $\eta$는 실수인 복소수이고, 그 실수부는 $\sum_h c(h) \operatorname{Re} \psi(h) = \theta_\psi$이므로 $\eta = \iota(\theta_\psi)$이다. $\psi$가 준동형이므로 [[cayley-graph|케일리 그래프]]의 (4)에서
$$
\begin{aligned}
\mathrm{M}_{a^c}^{\mathbb{C}} \psi(x) &= \sum_{h \in H} \iota(c(h))\, \psi(xh) \\
&= \psi(x) \sum_{h \in H} \iota(c(h))\, \psi(h) \\
&= \iota(\theta_\psi)\, \psi(x)
\end{aligned}
$$
이다. $\operatorname{Re} \overline{\psi(h)} = \operatorname{Re} \psi(h)$이므로 마지막 등식이 성립한다.

**(2).** $|\widehat{H}| = |H|$이다. [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (4)에 의해 $\widehat{H}$의 서로 다른 두 원소는 $\mathbb{C}^H$의 내적 $\langle \cdot, \cdot \rangle_H$([[class-function|류함수와 그 내적]])에 대하여 직교하고 어느 것도 $0$이 아니므로, $\widehat{H}$의 원소를 한 번씩 늘어놓은 열은 $\mathbb{C}$ 위에서 일차독립이다. (1)과 케일리 그래프의 (5)의 (ii)에서 첫 문장이 나온다. 모든 $x$에서 $a^c_x = \sum_h c(h) = \theta_{u_H}$이므로 [[ordered-eigenvalues|크기순 고윳값]]의 (4)의 (iii)에 의해 $\lambda^\uparrow_k(\mathrm{L}_{a^c}) = \theta_{u_H} - \lambda^\downarrow_k(\mathrm{M}_{a^c})$이고, 둘째 문장이 나온다.

**(3).** 케일리 그래프의 (4)에 의해 $a^c = a^{\operatorname{Cay}(H, S)}$이므로 (ii)는 (2)이다. (i)의 등식은 $c = e_S$를 넣은 것이다. $|\psi(s)| = 1$이므로 $-1 \le \operatorname{Re} \psi(s) \le 1$이고, 더하면 $|\theta_\psi| \le |S|$이다. $\theta_\psi = |S|$이면 $1$ 이하인 $|S|$개의 수의 합이 $|S|$이므로 모든 $s \in S$에서 $\operatorname{Re} \psi(s) = 1$이고, $|\psi(s)|^2 = (\operatorname{Re} \psi(s))^2 + (\operatorname{Im} \psi(s))^2 = 1$에서 $\operatorname{Im} \psi(s) = 0$, 곧 $\psi(s) = 1$이다. 거꾸로는 바로 나온다.

**(4).** [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)에 의해 $\widehat{\mathbb{Z}_n}$의 원소는 $0 \le k \le n - 1$인 정수 $k$마다 하나씩 있는 서로 다른 $\lambda_k$이고, $\lambda_k([j]) = \omega_n^{jk} = \exp(2\pi i jk / n)$이다([[representation-examples|표현의 예]]의 (4)의 (i)). 그 실수부는 $\cos(2\pi jk / n)$이다. $\mathbb{Z}_n = \{[0], \dots, [n-1]\}$이므로 (2)에 넣으면 된다.

**(5).** $\psi_1$과 $\psi_2$가 준동형이고 $\mathbb{C}$의 곱이 교환되므로
$$
\begin{aligned}
&\psi_1(g_1 h_1)\, \psi_2(g_2 h_2) \\
&= \psi_1(g_1) \psi_2(g_2) \cdot \psi_1(h_1) \psi_2(h_2)
\end{aligned}
$$
이다. 값이 모두 $0$이 아니므로 이 함수는 $H$에서 $\mathbb{C}^\times$로의 준동형, 곧 $\widehat{H}$의 원소이다. 이 함수의 $(h_1, e_2)$에서의 값은 $\psi_1(h_1)$이고 $(e_1, h_2)$에서의 값은 $\psi_2(h_2)$이므로($e_1$, $e_2$는 항등원) 대응은 단사이다. $|\widehat{H_1} \times \widehat{H_2}| = |H_1| |H_2| = |H| = |\widehat{H}|$이므로 전단사이다. 나머지는 (2)이다.
:::

## 예시와 반례

:::example[마주 보는 점도 이은 팔각형]
$H = \mathbb{Z}_8$, $S = \{[1], [4], [7]\}$이면 $\operatorname{Cay}(H, S)$는 여덟 점을 차례로 잇고 마주 보는 점끼리도 이은 그래프입니다. (4)에 의해 고윳값은 $2\cos(\pi k / 4) + \cos(\pi k)$($0 \le k \le 7$)이고, $k = 0, 1, \dots, 7$에서 차례로 $3$, $\sqrt{2} - 1$, $1$, $-\sqrt{2} - 1$, $-1$, $-\sqrt{2} - 1$, $1$, $\sqrt{2} - 1$입니다. 합은 $0$이고, 제곱의 합은 $9 + 1 + 1 + 1 + 2(3 - 2\sqrt{2}) + 2(3 + 2\sqrt{2}) = 24$로 변의 개수 $12$의 $2$배입니다.
:::

:::example[군 $\mathbb{Z}_2 \times \mathbb{Z}_4$로 만든 정육면체]
$H = \mathbb{Z}_2 \times \mathbb{Z}_4$이고 $S = \{([1], [0]), ([0], [1]), ([0], [-1])\}$이라 합시다. (5)에 의해 고윳값은 $\varepsilon + 2\cos(\pi k / 2)$이고 $\varepsilon \in \{1, -1\}$, $0 \le k \le 3$입니다. $2\cos(\pi k / 2)$는 $2, 0, -2, 0$이므로 고윳값은 $3, 1, 1, 1, -1, -1, -1, -3$입니다. $\mathsf{Cu}_3$의 고윳값과 같고, 이 그래프는 실제로 $\mathsf{Cu}_3$과 동형입니다. 군 $\mathbb{Z}_2 \times \mathbb{Z}_4$와 $\mathbb{Z}_2$ 세 개의 직곱은 동형이 아니지만 같은 그래프를 줍니다.
:::

:::example[음수 무게]
$H = \mathbb{Z}_3$이고 $c([0]) = 0$, $c([1]) = c([2]) = -1$이면 $\theta$는 $k = 0$에서 $-2$, $k = 1, 2$에서 $-2\cos(2\pi / 3) = 1$입니다. $\mathrm{M}_{a^c}$의 크기순 고윳값은 $1, 1, -2$이고 상수함수가 가장 작은 고윳값에 속합니다. (3)의 $|\theta_\psi| \le \theta_{u_H}$는 무게가 음수이면 성립하지 않을 수 있습니다.
:::

:::counterexample[아벨군이 아닌 군에서 1차원 지표만 쓰면]
$H = S_3$이고 $S = \{(1\ 2), (1\ 2\ 3), (1\ 3\ 2)\}$이면 1차원 지표는 $u_H$와 부호 $\operatorname{sgn}$ 둘뿐이고, 증명의 (1)은 이 둘에서 그대로 성립해 고윳값 $3$과 $-1 + 1 + 1 = 1$을 줍니다. 꼭짓점은 여섯 개라 고윳값 네 개가 더 있어야 합니다. 이 그래프는 삼각형 두 개를 대응하는 점끼리 이은 $K_2 \mathbin{\square} K_3$과 동형이고, 고윳값은 $3, 1, 0, 0, -2, -2$입니다. (2)는 1차원 지표의 개수가 $|H|$라는 데 기대고 있습니다.
:::

## 확인 질문

:::check[$H = \mathbb{Z}_2 \times \mathbb{Z}_2$이고 $S = \{([1], [0]), ([0], [1])\}$일 때 네 고윳값은?]
$\widehat{\mathbb{Z}_2}$의 두 지표는 $[1]$에서 $1$과 $-1$입니다. (5)에 의해 고윳값은 $\varepsilon_1 + \varepsilon_2$($\varepsilon_1, \varepsilon_2 \in \{1, -1\}$)이고 $2, 0, 0, -2$입니다.
:::

:::check[$n$이 짝수이고 $S \subseteq \mathbb{Z}_n$의 원소가 모두 홀수의 합동류이면 고윳값에 어떤 대칭이 있는가?]
$j$가 홀수이면 $\cos(2\pi j(k + n/2)/n) = \cos(2\pi jk/n + \pi j) = -\cos(2\pi jk/n)$입니다. 따라서 $k$에서의 고윳값과 $k + n/2$에서의 고윳값은 부호만 다르고, 고윳값을 늘어놓은 것은 $0$에 대하여 대칭입니다. 이 그래프는 짝수의 합동류와 홀수의 합동류를 이분할로 갖습니다.
:::

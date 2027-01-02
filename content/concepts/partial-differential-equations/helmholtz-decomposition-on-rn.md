---
title: 전체 공간과 주기 상자의 헬름홀츠 분해
title_en: The Helmholtz Decomposition on the Whole Space and on the Periodic Box
aliases: [ℝⁿ 의 헬름홀츠 분해, 비오–사바르 법칙, 푸리에 꼴의 르레 사영, Biot–Savart law, Helmholtz decomposition on the whole space]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "42B10", "31B10"]
level: grad
summary: "벽이 없는 공간에서 벡터장을 발산이 없는 부분과 기울기로 나누는 식을 세 가지로 적는다. 뉴턴 퍼텐셜, 푸리에 변환에서의 곱셈, 소용돌이도에서 속도를 되찾는 비오–사바르 법칙이다. 주기 상자에서는 르레 사영이 미분과 바뀌고 모든 차수의 크기를 늘리지 않는다."
requires: [solenoidal-spaces, helmholtz-leray-decomposition, newtonian-potential, newtonian-potential-at-infinity, newtonian-potential-of-bounded-data, fundamental-solution-of-the-laplacian, interior-estimates-for-harmonic-functions, harmonic-function-in-rn, divergence-theorem-on-balls-in-rn, vector-fields-and-forms, square-integrable-functions-on-an-open-set, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, fourier-inversion-on-rn, complex-valued-integrals-over-open-sets, orthonormal-basis-of-a-hilbert-space, norm-in-inner-product-space]
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "2.1절, 식 (2.11)과 그 뒤의 글 (p.16)"
    checked: original
    note: "출처는 전체 공간에서 힘의 푸리에 변환에 I − ξ⊗ξ/|ξ|² 를 곱한 것이 압력의 기울기를 뺀 힘의 변환이라고 적는다. 이 항목의 (3)이 그 식이다. (1)–(5)의 증명은 이 사이트에서 썼다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "1절, 식 (1.3)과 그 뒤의 글 (p.2); 3.2절 (p.17)"
    checked: original
    note: "출처는 소용돌이도에서 속도를 되찾는 것을 비오–사바르 핵의 적분으로 적는다. 이 항목의 (5)에 해당한다. p.17 에는 소용돌이도의 적분이 0 이 아니면 그 속도가 𝐋² 에 들지 않는다는 말이 있고, 예시 '원판 모양의 소용돌이'의 바깥 속력에서 그것이 보인다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$인 자연수이고 $x \in \mathbb{R}^n$의 [[norm-in-inner-product-space|노름]]은 $|x|$로 쓴다. 뉴턴 퍼텐셜 $\operatorname{New}$는 [[newtonian-potential|뉴턴 퍼텐셜]], $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{curl}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $C_c^\infty(\mathbb{R}^n)$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], 푸리에 변환 $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 것이다. 벡터장에 $\operatorname{New}$, $\mathsf{F}$, $\operatorname{lap}$을 쓸 때는 성분마다 쓴다.

(1)–(3), (5)에서 $v$는 성분이 $C_c^\infty(\mathbb{R}^n)$의 원소인 벡터장이고
$$
q = \operatorname{New}(\operatorname{div} v), \quad w = v - \operatorname{grad} q
$$
이다. 다음이 성립한다.

1. (분해) $q$와 $w$는 매끄럽고 $v = w + \operatorname{grad} q$, $\operatorname{div} w = 0$이다. 실수 $A$, $L > 0$이 있어 $|x| \ge L$이면
   $$
   \begin{gathered}
   |q(x)| \le A|x|^{1-n}, \\
   |w(x)| = |\operatorname{grad} q(x)| \le A|x|^{-n}
   \end{gathered}
   $$
   이다. $|w|^2$, $|\operatorname{grad} q|^2$, $\langle w, \operatorname{grad} q \rangle$는 절대적분가능하고
   $$
   \begin{aligned}
   &\int_{\mathbb{R}^n}\langle w, \operatorname{grad} q \rangle = 0, \\
   &\int_{\mathbb{R}^n}|v|^2 = \int_{\mathbb{R}^n}|w|^2 \\
   &\qquad + \int_{\mathbb{R}^n}|\operatorname{grad} q|^2
   \end{aligned}
   $$
   이다.
2. (유일성) $w'$이 연속미분가능한 벡터장이고 $q'$이 두 번 연속미분가능한 함수이며 $v = w' + \operatorname{grad} q'$, $\operatorname{div} w' = 0$이고 $|x| \to \infty$일 때 $\operatorname{grad} q'(x) \to 0$이면, $w' = w$이고 $\operatorname{grad} q' = \operatorname{grad} q$이다.
3. (푸리에 변환의 꼴) $\widehat{v} = \mathsf{F}v$로 쓰고 $\xi \ne 0$이면
   $$
   m(\xi) = \widehat{v}(\xi) - \frac{\sum_{j=1}^{n}\xi_j\widehat{v}_j(\xi)}{|\xi|^2}\,\xi,
   $$
   $m(0) = 0$으로 둔다. $m$은 절대적분가능하고 모든 $x$에서
   $$
   \begin{aligned}
   &w(x) \\
   &\ = \int_{\mathbb{R}^n} m(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi
   \end{aligned}
   $$
   이다.
4. (주기 상자) $n \in \{2, 3\}$이고 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 틀 (P)와 그 (4)의 $\Lambda^+$, $\alpha_k$, $\beta_k$, [[helmholtz-leray-decomposition|헬름홀츠–르레 분해]]의 르레 사영 $\mathbb{P}$를 쓰자. $u \in \mathbf{L}^2(Q)^n$에 대하여 $\alpha_k(u) = (\alpha_k(u_1), \dots, \alpha_k(u_n)) \in \mathbb{R}^n$으로 쓰고 $\beta_k(u)$도 같게 쓴다. $b \in \mathbb{R}^n$과 $k \in \Lambda^+$에 대하여 $\Pi_kb = b - |k|^{-2}\langle b, k \rangle k$로 둔다.
   - (i) 모든 $i$에서 $\langle(\mathbb{P}u)_i, J_Q1 \rangle = 0$이고 모든 $k \in \Lambda^+$에서
     $$
     \begin{aligned}
     \alpha_k(\mathbb{P}u) &= \Pi_k\alpha_k(u), \\
     \beta_k(\mathbb{P}u) &= \Pi_k\beta_k(u)
     \end{aligned}
     $$
     이다. 또 $u - \mathbb{P}u$는 상수 벡터장이 주는 원소와 어떤 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$의 $\mathsf{D}q$의 합이다.
   - (ii) $s$가 실수이면 $[0, \infty]$의 값으로
     $$
     \begin{aligned}
     &\sum_{k \in \Lambda^+}|k|^{2s}\bigl(|\alpha_k(\mathbb{P}u)|^2 \\
     &\qquad\qquad + |\beta_k(\mathbb{P}u)|^2\bigr) \\
     &\ \le \sum_{k \in \Lambda^+}|k|^{2s}\bigl(|\alpha_k(u)|^2 \\
     &\qquad\qquad + |\beta_k(u)|^2\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $u \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$이면 $\mathbb{P}u \in V_{\mathrm{per}}$이고 모든 $j$에서 $\mathsf{D}_j\mathbb{P}u = \mathbb{P}\mathsf{D}_ju$, $\lVert \mathsf{D}\mathbb{P}u \rVert \le \lVert \mathsf{D}u \rVert$이다.
5. (**비오–사바르 법칙**)
   - (i) $n = 3$이고 $\omega = \operatorname{curl} v$이면 모든 $x$에서
     $$
     \begin{aligned}
     &w(x) = -\operatorname{curl}(\operatorname{New}\omega)(x) \\
     &\ = -\frac{1}{4\pi}\int_{\mathbb{R}^3 - \{x\}}\frac{1}{|x - y|^3} \\
     &\qquad \cdot (x - y) \times \omega(y)\,dy
     \end{aligned}
     $$
     이다.
   - (ii) $n = 2$이고 $\omega = \partial_1v_2 - \partial_2v_1$, $\psi = -\operatorname{New}\omega$이면 모든 $x$에서
     $$
     \begin{aligned}
     &w(x) = (\partial_2\psi(x), -\partial_1\psi(x)) \\
     &\ = \frac{1}{2\pi}\int_{\mathbb{R}^2 - \{x\}}\frac{\omega(y)}{|x - y|^2} \\
     &\qquad \cdot (y_2 - x_2,\ x_1 - y_1)\,dy
     \end{aligned}
     $$
     이다.

   특히 $\operatorname{div} v = 0$이면 $w = v$이므로 속도 $v$는 소용돌이도 $\omega$만으로 정해진다.
:::

:::english
Let $n \ge 2$, let $v$ be a vector field with components in $C_c^\infty(\mathbb{R}^n)$, and put $q = \operatorname{New}(\operatorname{div} v)$, $w = v - \operatorname{grad} q$.

1. (Decomposition) $q$ and $w$ are smooth, $v = w + \operatorname{grad} q$ and $\operatorname{div} w = 0$. There are $A$ and $L > 0$ such that $|q(x)| \le A|x|^{1-n}$ and $|w(x)| = |\operatorname{grad} q(x)| \le A|x|^{-n}$ for $|x| \ge L$. The functions $|w|^2$, $|\operatorname{grad} q|^2$ and $\langle w, \operatorname{grad} q \rangle$ are absolutely integrable, $\int\langle w, \operatorname{grad} q \rangle = 0$ and $\int|v|^2 = \int|w|^2 + \int|\operatorname{grad} q|^2$.
2. (Uniqueness) If $v = w' + \operatorname{grad} q'$ with $w'$ continuously differentiable, $\operatorname{div} w' = 0$, $q'$ twice continuously differentiable and $\operatorname{grad} q'(x) \to 0$ as $|x| \to \infty$, then $w' = w$ and $\operatorname{grad} q' = \operatorname{grad} q$.
3. (Fourier form) Let $\widehat{v} = \mathsf{F}v$, $m(\xi) = \widehat{v}(\xi) - |\xi|^{-2}\bigl(\sum_j\xi_j\widehat{v}_j(\xi)\bigr)\xi$ for $\xi \ne 0$ and $m(0) = 0$. Then $m$ is absolutely integrable and $w(x) = \int m(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi$ for every $x$.
4. (Periodic box) Let $n \in \{2, 3\}$ and use frame (P), its $\Lambda^+$, $\alpha_k$, $\beta_k$, and the Leray projection $\mathbb{P}$. For $u \in \mathbf{L}^2(Q)^n$ form $\alpha_k(u), \beta_k(u) \in \mathbb{R}^n$ componentwise, and let $\Pi_kb = b - |k|^{-2}\langle b, k \rangle k$.
   - (i) The components of $\mathbb{P}u$ have mean $0$, and $\alpha_k(\mathbb{P}u) = \Pi_k\alpha_k(u)$, $\beta_k(\mathbb{P}u) = \Pi_k\beta_k(u)$ for $k \in \Lambda^+$. Moreover $u - \mathbb{P}u$ is the sum of a constant vector field and $\mathsf{D}q$ for some $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$.
   - (ii) For real $s$, with values in $[0, \infty]$, $\sum_k|k|^{2s}(|\alpha_k(\mathbb{P}u)|^2 + |\beta_k(\mathbb{P}u)|^2) \le \sum_k|k|^{2s}(|\alpha_k(u)|^2 + |\beta_k(u)|^2)$.
   - (iii) If $u \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$, then $\mathbb{P}u \in V_{\mathrm{per}}$, $\mathsf{D}_j\mathbb{P}u = \mathbb{P}\mathsf{D}_ju$ for every $j$, and $\lVert \mathsf{D}\mathbb{P}u \rVert \le \lVert \mathsf{D}u \rVert$.
5. (Biot–Savart law)
   - (i) If $n = 3$ and $\omega = \operatorname{curl} v$, then $w = -\operatorname{curl}(\operatorname{New}\omega)$, that is, $w(x) = -\frac{1}{4\pi}\int\frac{(x - y) \times \omega(y)}{|x - y|^3}\,dy$.
   - (ii) If $n = 2$, $\omega = \partial_1v_2 - \partial_2v_1$ and $\psi = -\operatorname{New}\omega$, then $w = (\partial_2\psi, -\partial_1\psi)$, that is, $w(x) = \frac{1}{2\pi}\int\frac{(y_2 - x_2,\ x_1 - y_1)}{|x - y|^2}\,\omega(y)\,dy$.

   In particular, if $\operatorname{div} v = 0$, then $w = v$, so the velocity is determined by the vorticity.
:::

## 직관

벽이 없으면 경계 조건을 맞출 일이 없고, 분해의 식을 직접 적을 수 있습니다. 발산을 모두 $q$에 맡기려면 $\operatorname{lap} q = \operatorname{div} v$를 풀면 되고, 전체 공간에서 그 풀이는 뉴턴 퍼텐셜입니다.

푸리에 변환에서는 더 단순합니다. 진동수 $\xi$의 물결 $b\exp(2\pi i\langle x, \xi \rangle)$의 발산은 $b$의 $\xi$ 방향 성분만 봅니다. 그래서 물결마다 $b$에서 $\xi$와 나란한 부분을 빼면 발산이 사라집니다. 사영이 진동수마다 따로 일어나므로 미분처럼 진동수를 곱하는 연산과 순서를 바꿀 수 있습니다. 벽이 있는 영역에서는 그럴 수 없었다는 것과 견주어 보십시오.

비오–사바르 법칙은 소용돌이가 둘레의 유체를 돌리는 모습을 적은 것입니다. $y$에 있는 작은 소용돌이는 $x$에서 선분 $x - y$에 수직인 방향의 속도를 만들고, 그 크기는 평면에서는 거리에, 공간에서는 거리의 제곱에 반비례합니다. 전류가 만드는 자기장의 식과 같은 꼴이라 이름도 같습니다.

어느 꼴로 적든 한 점의 $w$를 알려면 공간 전체의 $v$를 알아야 합니다. 한곳에만 있는 힘도 압력을 거쳐 곧바로 먼 곳에 닿습니다. 비압축이라는 가정이 소리의 속도를 무한대로 둔 것과 같기 때문입니다.

## 증명

:::idea
시험함수는 제 라플라시안의 뉴턴 퍼텐셜이고, 뉴턴 퍼텐셜은 편미분과 바뀐다. 이 두 사실로 (1)과 (5)가 나온다. (2)와 (3)은 유계인 조화함수가 상수라는 리우빌의 정리로 끝난다. (4)는 삼각함수의 기저에서 계수를 읽는 것이다.
:::

:::hint
$\operatorname{lap} v = \operatorname{grad}\operatorname{div} v - \operatorname{curl}\operatorname{curl} v$의 양변에 $\operatorname{New}$를 쓰면 무엇이 됩니까?
:::

:::hint
(3)에서는 $\xi$와 나란한 부분의 역변환 $G$가 회전이 없고 $\operatorname{div} G = \operatorname{div} v$라는 것, 그리고 멀리서 $0$으로 간다는 것을 보이세요.
:::

:::proof
**1의 증명.** $f = \operatorname{div} v \in C_c^\infty(\mathbb{R}^n)$이고 부분적분에서 $\int_{\mathbb{R}^n}f = 0$이다. 뉴턴 퍼텐셜의 (1)과 (2)에 의해 $q$는 매끄럽고 $\operatorname{lap} q = f$이므로 $\operatorname{div} w = f - \operatorname{lap} q = 0$이다. $v$와 $f$가 $B(0, L/2)$ 밖에서 $0$이 되게 $L$을 잡으면, [[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]의 (1)에서 $Q = 0$인 경우가 $q$와 $\operatorname{grad} q$의 부등식이고, $|x| \ge L$에서 $w = -\operatorname{grad} q$이다.

$|x|^{-2n}$은 $|x| \ge L$에서 절대적분가능하므로 세 함수는 절대적분가능하다. $\operatorname{div}(qw) = \langle \operatorname{grad} q, w \rangle$이므로 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (1)에 의해 $r \ge L$일 때
$$
\begin{aligned}
&\Bigl|\int_{B(0, r)}\langle \operatorname{grad} q, w \rangle\Bigr| \\
&\quad \le n\kappa_nr^{n-1} \cdot A^2r^{1-2n}
\end{aligned}
$$
이고 오른쪽은 $r \to \infty$일 때 $0$으로 간다. $\kappa_n$은 반지름이 $1$인 공의 부피이다. 마지막 식은 $|v|^2 = |w|^2 + 2\langle w, \operatorname{grad} q \rangle + |\operatorname{grad} q|^2$을 적분한 것이다.

**2의 증명.** $\operatorname{lap} q' = \operatorname{div} v = \operatorname{lap} q$이므로 $h = q' - q$는 [[harmonic-function-in-rn|조화함수]]이고, 조화함수는 매끄러우므로 $\partial_jh$도 조화함수이다. $\partial_jh$는 연속이고 멀리서 $0$으로 가므로 유계이고, [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (5)에 의해 상수이며, 그 상수는 $0$이다.

**3의 증명.** $\widehat{v}$의 성분은 급감소함수이고, 코시–슈바르츠 부등식에서 $|m(\xi)| \le 2|\widehat{v}(\xi)|$이다. $m$은 원점 밖에서 연속이고 유계이므로 상자마다 적분가능하고([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]), $|\xi|^rm(\xi)$는 모든 정수 $r \ge 0$에서 절대적분가능하다. $b(\xi) = \widehat{v}(\xi) - m(\xi)$로 두면 $b$도 그렇다.
$$
G(x) = \int_{\mathbb{R}^n} b(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi
$$
는 [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (6)의 (i)에 의해 매끄럽고 편미분을 적분 안으로 넣을 수 있다. $\xi \ne 0$에서 $b_i(\xi) = \xi_i\,c(\xi)$, $c(\xi) = |\xi|^{-2}\sum_l\xi_l\widehat{v}_l(\xi)$이므로 $\xi_jb_i = \xi_ib_j$이고 $\partial_jG_i = \partial_iG_j$이다. 또 $\sum_j\xi_jb_j = \sum_j\xi_j\widehat{v}_j$이므로 [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (1)과 푸리에 반전 공식의 (3)에 의해 $\operatorname{div} G = \operatorname{div} v$이다. 따라서
$$
\begin{aligned}
\operatorname{lap} G_i &= \sum_{j=1}^{n}\partial_j\partial_iG_j = \partial_i\operatorname{div} v \\
&= \operatorname{lap}\partial_iq
\end{aligned}
$$
이고 $G_i - \partial_iq$의 실수부와 허수부는 유계인 조화함수이다. 조화함수의 안쪽 어림의 (5)에 의해 이것은 상수이다.

$|x| \to \infty$일 때 $G(x) \to 0$임을 보이자. $\varepsilon > 0$에 대하여, $b$가 유계이므로 $\delta > 0$을 작게 잡아 $\int_{B(0, \delta)}|b| < \varepsilon$이 되게 한다. 값이 $[0, 1]$에 들고 $|\xi| \le \delta/2$에서 $0$, $|\xi| \ge \delta$에서 $1$인 연속함수 $\chi$를 곱한 $\chi b$는 연속이고 절대적분가능하므로, 푸리에 변환과 미분 항목의 (5)에 의해 $\int\chi b\exp(2\pi i\langle x, \xi \rangle)\,d\xi$는 $|x| \to \infty$일 때 $0$으로 간다. 나머지는 $\int_{B(0, \delta)}|b| < \varepsilon$ 이하이므로 $G(x) \to 0$이다. $\partial_iq$도 $0$으로 가므로 상수는 $0$이고 $G = \operatorname{grad} q$이다. $v(x) = \int\widehat{v}\exp(2\pi i\langle x, \xi \rangle)\,d\xi$에서 빼면 (3)을 얻는다.

**4의 증명.** 발산이 없는 벡터장의 공간 항목의 (4)의 (i)에 의해 $H_{\mathrm{per}}$의 정규직교 기저는 $\gamma\cos\langle k, x \rangle\,a_{k,l}$과 $\gamma\sin\langle k, x \rangle\,a_{k,l}$이 주는 원소이다. $\mathbb{P}u$는 $u$의 이 기저에 대한 전개이고([[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]), 첫째 것과 $u$의 내적은 $\langle \alpha_k(u), a_{k,l} \rangle$이므로
$$
\begin{aligned}
\alpha_k(\mathbb{P}u) &= \sum_{l=1}^{n-1}\langle \alpha_k(u), a_{k,l} \rangle a_{k,l} \\
&= \Pi_k\alpha_k(u)
\end{aligned}
$$
이다. 뒤의 등호는 $k/|k|, a_{k,1}, \dots, a_{k,n-1}$이 $\mathbb{R}^n$의 정규직교 기저라는 데서 나온다. $\beta_k$도 같고, 평균이 $0$이라는 것은 $\mathbb{P}u \in H_{\mathrm{per}}$에서 나온다.

$|\Pi_kb| \le |b|$이므로 (ii)가 성립한다. $u \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$이면 (ii)의 $s = 1$인 경우와 발산이 없는 벡터장의 공간 항목의 (4)의 (iv)에 의해 $\mathbb{P}u \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$이고 $\lVert \mathsf{D}\mathbb{P}u \rVert \le \lVert \mathsf{D}u \rVert$이다. $\mathbb{P}u \in H_{\mathrm{per}}$이므로 모든 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$에서 $\langle \mathbb{P}u, \mathsf{D}q \rangle = 0$이고, 계수의 식에서 $\alpha_k(\operatorname{div}\mathbb{P}u) = \langle k, \beta_k(\mathbb{P}u) \rangle = 0$, $\beta_k(\operatorname{div}\mathbb{P}u) = -\langle k, \alpha_k(\mathbb{P}u) \rangle = 0$이며 $\operatorname{div}\mathbb{P}u$의 평균도 $0$이므로 $\operatorname{div}\mathbb{P}u = 0$이다. 그 항목의 (4)의 (iii)에 의해 $\mathbb{P}u \in V_{\mathrm{per}}$이다. 같은 계수의 식에서
$$
\begin{aligned}
\alpha_k(\mathsf{D}_j\mathbb{P}u) &= k_j\Pi_k\beta_k(u) \\
&= \Pi_k\alpha_k(\mathsf{D}_ju) \\
&= \alpha_k(\mathbb{P}\mathsf{D}_ju)
\end{aligned}
$$
이고 $\beta_k$도 같으며 두 쪽의 평균이 $0$이므로 $\mathsf{D}_j\mathbb{P}u = \mathbb{P}\mathsf{D}_ju$이다.

(i)의 마지막 말을 보이자. $b_k = |k|^{-2}\langle \alpha_k(u), k \rangle$, $b_k' = |k|^{-2}\langle \beta_k(u), k \rangle$로 두면 $|k|^2(b_k^2 + b_k'^2) \le |\alpha_k(u)|^2 + |\beta_k(u)|^2$이고 오른쪽의 합은 유한하다. 따라서 $\alpha_k(q) = -b_k'$, $\beta_k(q) = b_k$이고 평균이 $0$인 $q \in \mathbf{L}^2(Q)$가 있고 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$이다. $\alpha_k(\mathsf{D}q) = b_kk = \alpha_k(u - \mathbb{P}u)$, $\beta_k(\mathsf{D}q) = b_k'k = \beta_k(u - \mathbb{P}u)$이므로 $u - \mathbb{P}u - \mathsf{D}q$의 성분은 상수함수가 주는 원소이다.

**5의 증명.** 뉴턴 퍼텐셜의 (6)과 (1)에 의해 $v = \operatorname{New}(\operatorname{lap} v)$이고 $\operatorname{grad} q = \operatorname{New}(\operatorname{grad}\operatorname{div} v)$이므로
$$
w = \operatorname{New}(\operatorname{lap} v - \operatorname{grad}\operatorname{div} v)
$$
이다. $n = 3$이면 성분을 펴서 확인할 수 있듯이 괄호 안은 $-\operatorname{curl}\omega$이다. $\operatorname{New}$가 편미분과 바뀌므로 $w = -\operatorname{curl}(\operatorname{New}\omega)$이다. $n = 2$이면 괄호 안은 $(-\partial_2\omega, \partial_1\omega)$이므로 $w = (\partial_2\psi, -\partial_1\psi)$이다.

[[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 (1)을 $\omega$가 그 밖에서 $0$인 공에 쓰고 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (1)의 (ii)를 쓰면, $h \in C_c^\infty(\mathbb{R}^n)$에서
$$
\begin{aligned}
&\partial_j\operatorname{New} h(x) \\
&\ = \int_{\mathbb{R}^n - \{x\}}\frac{x_j - y_j}{n\kappa_n|x - y|^n}\,h(y)\,dy
\end{aligned}
$$
이다. $3\kappa_3 = 4\pi$, $2\kappa_2 = 2\pi$이다. $n = 3$이면 $\operatorname{curl}(\operatorname{New}\omega)$의 첫째 성분 $\partial_2\operatorname{New}\omega_3 - \partial_3\operatorname{New}\omega_2$는 $(x - y) \times \omega(y)$의 첫째 성분을 $4\pi|x - y|^3$으로 나눈 것의 적분이고, 다른 성분도 번호를 돌리면 같다. $n = 2$이면 $\partial_2\psi = -\partial_2\operatorname{New}\omega$, $-\partial_1\psi = \partial_1\operatorname{New}\omega$에 넣으면 된다.

$\operatorname{div} v = 0$이면 $q = 0$이므로 $w = v$이다.
:::

## 예시와 반례

:::example[한곳에만 있는 힘이 먼 곳에 닿는다]
$\varphi \in C_c^\infty(B(0, 1))$이 $|x|$만의 함수이고 $0$ 이상이며 $\int\varphi = 1$이라 하고, $n = 2$에서 $v = (\varphi, 0)$으로 둡니다. $q = \operatorname{New}(\partial_1\varphi) = \partial_1\operatorname{New}\varphi$이고, 라플라시안의 기본해 항목의 (5)의 (iii)에 의해 $|x| \ge 1$에서 $\operatorname{New}\varphi(x) = \frac{1}{2\pi}\ln|x|$이므로 거기서
$$
\begin{gathered}
q(x) = \frac{x_1}{2\pi|x|^2}, \\
w(x) = -\frac{(x_2^2 - x_1^2,\ -2x_1x_2)}{2\pi|x|^4}
\end{gathered}
$$
입니다. $v$가 $0$인 $|x| > 1$의 모든 점에서 $|w(x)| = \frac{1}{2\pi|x|^2} > 0$입니다. $n = 2$에서 (1)의 $|x|^{-n}$을 더 줄일 수 없다는 것과, $w$가 절대적분가능하지 않을 수 있다는 것도 이 예에서 보입니다. (3)을 "$w$의 푸리에 변환은 $m$"이라고 쓰지 않고 역변환의 식으로 쓴 까닭입니다.
:::

:::example[원판 모양의 소용돌이]
$n = 2$에서 $\omega$가 $|x|$만의 함수이면 비오–사바르 법칙의 속도는 원을 따라 돕니다. 반지름 $r$인 원 위에서 속력은 그 안에서 $\omega$를 적분한 값을 $2\pi r$로 나눈 것입니다. $\omega$가 $B(0, a)$ 밖에서 $0$이면 바깥의 속력은 $\frac{1}{2\pi r}\int\omega$입니다. $\omega$의 적분이 $0$이 아니면 이 속도는 콤팩트 집합 밖에서 $0$인 벡터장이 아니므로 이 항목의 $v$가 될 수 없습니다. 실제로 콤팩트 집합 밖에서 $0$인 $v$의 $\omega$는 적분이 늘 $0$입니다.
:::

:::counterexample[멀리서 0 으로 간다는 조건을 빼면 유일하지 않다]
$v = 0$은 $w' = (1, 0, \dots, 0)$과 $q' = -x_1$의 분해도 가집니다. $\operatorname{div} w' = 0$이지만 $\operatorname{grad} q'$은 멀리서 $0$으로 가지 않습니다. 조화함수 $h$의 기울기는 언제나 발산이 없으므로, $w$에 $\operatorname{grad} h$를 더하고 $q$에서 $h$를 빼도 (2)의 다른 조건은 모두 지켜집니다.
:::

## 확인 질문

:::check[(4)의 (iii)이 벽이 있는 영역에서 거짓인 까닭은 무엇인가?]
헬름홀츠–르레 분해의 (4)에서 $v \in \mathbf{H}^1_0(\Omega)^2$인데 $\mathbb{P}v$는 벽에서 미끄러졌습니다. 주기 상자에는 벽이 없고, 사영이 진동수마다 상수 행렬 $\Pi_k$를 곱하는 것이어서 $k_j$를 곱하는 미분과 바뀝니다.
:::

:::check[평면에서 소용돌이도 ω 를 두 배로 하면 속도는 어떻게 되는가?]
$\operatorname{div} v = 0$이면 두 배가 됩니다. 비오–사바르 법칙은 $\omega$에 대하여 선형입니다. 다만 나비에–스토크스 방정식에서 $\omega$가 시각에 따라 변하는 방식은 선형이 아닙니다.
:::

---
title: 약하게 연속이고 소산이 유한한 함수
title_en: Weakly Continuous Functions with Finite Dissipation
aliases: [약한 연속과 소산, 에너지 공간의 함수, weakly continuous functions of time, energy class]
kind: theorem
field: functional-analysis
msc: ["46E40", "35Q30", "26A42"]
level: grad
summary: "시각마다 힐베르트 공간의 원소를 주는 함수를 좌표로 다룬다. 좌표마다 연속이고 소산의 적분이 유한한 함수의 부류를 정하고, 거의 모든 시각에 더 좋은 공간에 든다는 것, 비선형 식을 시각에 대해 적분할 수 있다는 것, 극한에서 크기가 커지지 않는다는 것과 좌표의 수렴에서 나오는 강한 수렴을 증명한다."
requires:
  - hilbert-space
  - orthonormal-basis-of-a-hilbert-space
  - solenoidal-spaces
  - lebesgue-integrable-function
  - null-set-of-reals
  - null-functions-and-almost-everywhere
  - representation-family
  - hilbert-space-valued-functions-of-time
  - lebesgue-monotone-convergence-theorem
  - lebesgue-dominated-convergence-theorem
  - uniform-limit-of-continuous-maps
  - weak-convergence-in-a-hilbert-space
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "4.2절, 정의 4.5 와 따름정리 4.6 (pp.44–45), 정리 4.7 의 증명의 단계 2, 3 (pp.48–49)"
    checked: original
    note: "출처는 나비에–스토크스 방정식의 약한 해가 시각에 대해 약하게 연속이고 소산이 적분가능하다는 것, 근사해의 소산의 하극한이 거의 모든 시각에 유한하다는 것, 약한 수렴과 노름의 수렴에서 강한 수렴을 얻는 논법을 전체 공간 ℝ³ 에서 쓴다. 이 항목은 콤팩트하게 들어가는 공간의 고유벡터로 적은 추상적인 꼴이고, 표현이 정해지는 적분의 규칙과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 실수 위의 무한차원 [[hilbert-space|힐베르트 공간]]이고 $\{e_k : k \in \mathbb{N}\}$은 그 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이며, $k \ne l$이면 $e_k \ne e_l$이다. $(\lambda_k)$는 $0 < \lambda_1 \le \lambda_2 \le \cdots$이고 무한히 커지는 실수열이다. $h \in H$에 대하여 $c_k(h) = \langle h, e_k \rangle$, $P_Kh = \sum_{k=1}^{K}c_k(h)e_k$로 쓰고
$$
\begin{gathered}
\mathsf{E}(h) = \sum_{k=1}^{\infty}\lambda_kc_k(h)^2 \in [0, \infty], \\
V = \{h \in H : \mathsf{E}(h) < \infty\}
\end{gathered}
$$
로 둔다. $V$에는 내적 $\langle g, h \rangle_V = \sum_k\lambda_kc_k(g)c_k(h)$와 노름 $\lVert h \rVert_V = \mathsf{E}(h)^{1/2}$을 준다. $h \in V$이면 $\lVert P_Kh \rVert_V \le \lVert h \rVert_V$이고 $P_Kh$는 $V$에서 $h$로 수렴한다. [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 두 틀은 그 (2)에 의해 이 가정을 만족하고, 거기서 $\mathsf{E}(h) = \lVert \mathsf{D}h \rVert^2$이다.

$T > 0$이다. [[lebesgue-integrable-function|르베그 적분]]의 적분과 [[null-set-of-reals|ℝ 의 영집합]]을 쓴다. 영집합 $Z$를 뺀 $[0, T] - Z$에서만 정해진 실숫값 함수는 $Z$에서 $0$으로 두고 적분한다. [[null-functions-and-almost-everywhere|거의 영인 함수와 거의 어디서나]]의 (5)에 의해 적분가능성과 적분은 $Z$에서 값을 어떻게 두든, $Z$를 더 큰 영집합으로 바꾸든 같다. $[a, b] \subseteq [0, T]$에서의 적분은 $\int_a^b$로 쓴다.

**부류 $\mathcal{W}_T$.** 함수 $u : [0, T] \to H$가 **약하게 연속**(weakly continuous)이라는 것은 모든 $h \in H$에서 $\langle u(s), h \rangle$가 $s$의 연속함수라는 뜻이다. 모든 $k$에서 $c_k(u(s))$가 $s$의 연속함수이고
$$
\begin{gathered}
\sup_{0 \le s \le T}\lVert u(s) \rVert < \infty, \\
\sup_K\int_0^T\mathsf{E}(P_Ku(s))\,ds < \infty
\end{gathered}
$$
인 $u : [0, T] \to H$ 전체의 집합을 $\mathcal{W}_T$로 쓰고, 그 원소를 **약하게 연속이고 소산이 유한한 함수**라 부른다. 둘째 줄의 적분은 연속함수 $\mathsf{E}(P_Ku(s)) = \sum_{k \le K}\lambda_kc_k(u(s))^2$의 적분이다. 다음이 성립한다.

1. (부류의 성질)
   - (i) $u : [0, T] \to H$가 유계이면, $u$가 약하게 연속인 것은 정확히 모든 $k$에서 $c_k(u(s))$가 연속일 때이다.
   - (ii) $\mathcal{W}_T$는 벡터공간이다. $u \in \mathcal{W}_T$이고 $0 \le a < T$이면 $s$를 $u(a + s)$로 보내는 함수는 $\mathcal{W}_{T-a}$의 원소이다. $C([0, T]; V)$의 원소는 $\mathcal{W}_T$의 원소이다.
2. (소산의 적분) $u \in \mathcal{W}_T$라 하자.
   - (i) $Z_u = \{s \in [0, T] : u(s) \notin V\}$는 영집합이고, 그 영 덮개열 하나가 $u$만으로 정해진다.
   - (ii) $[0, T] - Z_u$에서 정해진 함수 $\lVert u(s) \rVert_V^2$은 적분가능하고, 모든 $[a, b] \subseteq [0, T]$에서
     $$
     \begin{aligned}
     &\int_a^b\lVert u(s) \rVert_V^2\,ds \\
     &\quad = \sup_K\int_a^b\mathsf{E}(P_Ku(s))\,ds \\
     &\quad = \sum_{k=1}^{\infty}\lambda_k\int_a^bc_k(u(s))^2\,ds
     \end{aligned}
     $$
     이다.
   - (iii) $p \ge 1$이고 $\sup_K\int_0^T\mathsf{E}(P_Ku(s))^p\,ds < \infty$이면 $\lVert u(s) \rVert_V^{2p}$도 적분가능하고 그 적분은 이 상한이다.
3. (합성한 식의 적분) $r$이 자연수, $u_1, \dots, u_r \in \mathcal{W}_T$이고 $\Phi : [0, T] \times V^r \to \mathbb{R}$가 연속이며, $h$가 $[0, T]$에서 적분가능하고 $Z$가 영집합이라 하자. 모든 $K$와 $s \in [0, T] - Z$에서
   $$
   \begin{aligned}
   &|\Phi(s, P_Ku_1(s), \dots, P_Ku_r(s))| \\
   &\quad \le h(s)
   \end{aligned}
   $$
   라 하자.
   - (i) $g(s) = \Phi(s, u_1(s), \dots, u_r(s))$는 적분가능하고 $|\int_0^Tg| \le \int_0^Th$이다. $g_K(s) = \Phi(s, P_Ku_1(s), \dots, P_Ku_r(s))$는 $[0, T]$에서 연속이고 $\int_0^T|g_K - g|$는 $0$으로 수렴한다. $[0, T]$ 대신 그 안의 $[a, b]$를 써도 같다.
   - (ii) $g$의 표현 하나가 $\Phi$, $u_1, \dots, u_r$, $h$의 표현 하나와 $Z$의 영 덮개열 하나로 정해진다. 따라서 자연수 $j$마다 이런 자료를 주는 함수가 있으면, 얻은 $(g_j)$의 [[representation-family|표현족]]이 정해진다.
   - (iii) 실수 $C$가 있어 모든 $s$와 $h_1, \dots, h_r \in V$에서
     $$
     \begin{aligned}
     &|\Phi(s, h_1, \dots, h_r)| \\
     &\quad \le C\Bigl(1 + \sum_{i=1}^{r}\lVert h_i \rVert_V^2\Bigr)
     \end{aligned}
     $$
     이면 위의 가정이 $h(s) = C(1 + \sum_i\lVert u_i(s) \rVert_V^2)$으로 성립하고, $g$의 표현 하나가 $C$, $\Phi$와 $u_1, \dots, u_r$만으로 정해진다.
4. (극한과 아래반연속) $(u_m)$이 $\mathcal{W}_T$의 수열이고 실수 $R$, $M$이 모든 $m$과 $s$에서 $\lVert u_m(s) \rVert \le R$, $\int_0^T\lVert u_m(s) \rVert_V^2\,ds \le M$을 만족하며, $k$마다 $c_k(u_m(s))$가 $m \to \infty$일 때 $s \in [0, T]$에 대하여 고르게 수렴한다고 하자. 그러면 모든 $k$와 $s$에서 $c_k(u_m(s)) \to c_k(u(s))$인 $u : [0, T] \to H$가 정확히 하나 있고, $u \in \mathcal{W}_T$이며 다음이 성립한다.
   - (i) 모든 $s$에서 $u_m(s)$는 $u(s)$로 약하게 수렴하고 $\lVert u(s) \rVert \le \liminf_{m \to \infty}\lVert u_m(s) \rVert$이다.
   - (ii) 모든 $s$에서 $\mathsf{E}(u(s)) \le \liminf_{m \to \infty}\mathsf{E}(u_m(s))$이고, 모든 $[a, b] \subseteq [0, T]$에서
     $$
     \begin{aligned}
     &\int_a^b\lVert u(s) \rVert_V^2\,ds \\
     &\quad \le \liminf_{m \to \infty}\int_a^b\lVert u_m(s) \rVert_V^2\,ds
     \end{aligned}
     $$
     이다.
5. (좌표의 수렴에서 강한 수렴으로) (4)의 가정과 기호를 쓴다. 모든 $K$와 $m$에서
   $$
   \begin{aligned}
   &\int_0^T\lVert u_m(s) - u(s) \rVert^2\,ds \\
   &\quad \le \sum_{k=1}^{K}\int_0^T\bigl(c_k(u_m(s)) \\
   &\qquad\quad - c_k(u(s))\bigr)^2\,ds + \frac{4M}{\lambda_{K+1}}
   \end{aligned}
   $$
   이다. 따라서 $\int_0^T\lVert u_m - u \rVert^2$과 $\int_0^T\lVert u_m - u \rVert$는 $0$으로 수렴한다. $B : H \times H \to \mathbb{R}$가 쌍선형이고 모든 $x, y \in H$에서 $|B(x, y)| \le C\lVert x \rVert\lVert y \rVert$이면
   $$
   \begin{aligned}
   &\int_0^T|B(u_m(s), u_m(s)) \\
   &\qquad - B(u(s), u(s))|\,ds
   \end{aligned}
   $$
   도 $0$으로 수렴한다.
6. (강한 연속) $u : [0, T] \to H$가 약하게 연속이고 $a \in [0, T]$라 하자. $s \to a$일 때 $\limsup\lVert u(s) \rVert \le \lVert u(a) \rVert$이면 $u(s)$는 $H$에서 $u(a)$로 수렴한다. 한쪽에서만 다가가도 같다. 특히 $\lVert u(s) \rVert$가 $s$의 연속함수이면 $u \in C([0, T]; H)$이다.

$C([0, T]; H)$와 $C([0, T]; V)$는 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 뜻의 연속함수의 집합이다.
:::

:::english
Let $H$ be an infinite-dimensional real Hilbert space with orthonormal basis $\{e_k\}$ (distinct $e_k$), and let $0 < \lambda_1 \le \lambda_2 \le \cdots$ tend to infinity. Put $c_k(h) = \langle h, e_k \rangle$, $P_Kh = \sum_{k \le K}c_k(h)e_k$, $\mathsf{E}(h) = \sum_k\lambda_kc_k(h)^2 \in [0, \infty]$ and $V = \{h : \mathsf{E}(h) < \infty\}$ with inner product $\langle g, h \rangle_V = \sum_k\lambda_kc_k(g)c_k(h)$. Both frames of the item on the spaces $H$ and $V$ satisfy this, with $\mathsf{E}(h) = \lVert \mathsf{D}h \rVert^2$. Let $T > 0$. A real function defined on $[0, T]$ outside a null set is integrated after being given the value $0$ there.

**The class $\mathcal{W}_T$.** A function $u : [0, T] \to H$ is weakly continuous if $s \mapsto \langle u(s), h \rangle$ is continuous for every $h \in H$. $\mathcal{W}_T$ is the set of $u$ for which every $c_k(u(s))$ is continuous, $\sup_s\lVert u(s) \rVert < \infty$ and $\sup_K\int_0^T\mathsf{E}(P_Ku(s))\,ds < \infty$.

1. (The class) (i) A bounded $u$ is weakly continuous exactly when every $c_k(u(s))$ is continuous. (ii) $\mathcal{W}_T$ is a vector space, is stable under shifting the initial time, and contains $C([0, T]; V)$.
2. (The integral of the dissipation) Let $u \in \mathcal{W}_T$. (i) $Z_u = \{s : u(s) \notin V\}$ is a null set, and $u$ alone determines one null cover of it. (ii) $\lVert u(s) \rVert_V^2$ is integrable, and $\int_a^b\lVert u \rVert_V^2 = \sup_K\int_a^b\mathsf{E}(P_Ku) = \sum_k\lambda_k\int_a^bc_k(u)^2$. (iii) If $p \ge 1$ and $\sup_K\int_0^T\mathsf{E}(P_Ku)^p < \infty$, then $\lVert u \rVert_V^{2p}$ is integrable and its integral is this supremum.
3. (Integrals of composed expressions) Let $u_1, \dots, u_r \in \mathcal{W}_T$, let $\Phi : [0, T] \times V^r \to \mathbb{R}$ be continuous, $h$ integrable and $Z$ null, with $|\Phi(s, P_Ku_1(s), \dots, P_Ku_r(s))| \le h(s)$ for all $K$ and $s \notin Z$. (i) $g(s) = \Phi(s, u_1(s), \dots, u_r(s))$ is integrable, $|\int_0^Tg| \le \int_0^Th$, the functions $g_K$ obtained with $P_Ku_i$ are continuous, and $\int_0^T|g_K - g| \to 0$; the same holds on every $[a, b] \subseteq [0, T]$. (ii) One representation of $g$ is determined by $\Phi$, the $u_i$, one representation of $h$ and one null cover of $Z$; hence sequences of such data determine a representation family. (iii) If $|\Phi(s, h_1, \dots, h_r)| \le C(1 + \sum_i\lVert h_i \rVert_V^2)$, the hypothesis holds with $h = C(1 + \sum_i\lVert u_i \rVert_V^2)$, and $C$, $\Phi$ and the $u_i$ determine one representation of $g$.
4. (Limits and lower semicontinuity) Let $u_m \in \mathcal{W}_T$ with $\lVert u_m(s) \rVert \le R$ and $\int_0^T\lVert u_m \rVert_V^2 \le M$, and let $c_k(u_m(s))$ converge uniformly in $s$ for each $k$. Then there is exactly one $u : [0, T] \to H$ with $c_k(u_m(s)) \to c_k(u(s))$ for all $k$ and $s$; it lies in $\mathcal{W}_T$. (i) $u_m(s) \to u(s)$ weakly and $\lVert u(s) \rVert \le \liminf\lVert u_m(s) \rVert$ for every $s$. (ii) $\mathsf{E}(u(s)) \le \liminf\mathsf{E}(u_m(s))$ for every $s$, and $\int_a^b\lVert u \rVert_V^2 \le \liminf\int_a^b\lVert u_m \rVert_V^2$.
5. (From coordinates to strong convergence) In (4), $\int_0^T\lVert u_m - u \rVert^2 \le \sum_{k \le K}\int_0^T(c_k(u_m) - c_k(u))^2 + 4M/\lambda_{K+1}$ for all $K$ and $m$. Hence $\int_0^T\lVert u_m - u \rVert^2 \to 0$ and $\int_0^T\lVert u_m - u \rVert \to 0$, and $\int_0^T|B(u_m, u_m) - B(u, u)| \to 0$ for every bounded bilinear $B : H \times H \to \mathbb{R}$.
6. (Strong continuity) Let $u$ be weakly continuous and $a \in [0, T]$. If $\limsup_{s \to a}\lVert u(s) \rVert \le \lVert u(a) \rVert$, then $u(s) \to u(a)$ in $H$; one-sided limits may be used. In particular $u \in C([0, T]; H)$ if $\lVert u(s) \rVert$ is continuous.
:::

## 직관

시각에 따라 변하는 흐름을 힐베르트 공간 안에서 움직이는 점 $u(s)$로 봅니다. 3차원 나비에–스토크스 방정식에서 얻는 해는 그리 얌전하지 않습니다. 아는 것은 에너지 $\lVert u(s) \rVert^2$이 유계라는 것과, 점성이 없애는 빠르기 $\lVert u(s) \rVert_V^2$의 시각에 대한 적분이 유한하다는 것뿐입니다. 이 항목은 그 두 가지에서 얻을 수 있는 것을 모읍니다.

좌표 $c_k$는 모두 연속이지만 $u$ 자신은 $H$의 거리로 연속이 아닐 수 있습니다. 에너지가 점점 번호가 큰 좌표로 달아나면 좌표마다 보아서는 알아챌 수 없기 때문입니다. 첫 반례가 그런 움직임입니다. (6)은 에너지가 튀어 오르지만 않으면 이런 일이 없다고 말합니다.

(3)은 적분이 있는지를 한 번에 확인해 두는 규칙입니다. 좌표를 $K$개까지만 쓴 것은 연속함수이므로 걱정할 것이 없고, 그것을 모두 누르는 적분가능한 함수 $h$가 있으면 극한도 적분가능합니다. (ii)는 그 과정에 골라잡는 일이 없다는 말입니다. 적분가능한 함수마다 계단함수의 열로 된 표현이 있지만, 함수가 무한히 많이 있을 때 표현을 한꺼번에 얻으려면 규칙이 있어야 합니다.

(4)와 (5)는 근사해의 극한을 잡을 때 씁니다. 좌표마다의 수렴은 약한 수렴밖에 주지 않아서 제곱이 든 식에는 모자랍니다. 소산이 고르게 유한하면 번호가 큰 좌표에 남은 에너지는 평균해서 $M/\lambda_{K+1}$ 이하입니다. 그래서 유한 개의 좌표만 확인하면 시각에 대해 평균한 강한 수렴이 나옵니다.

## 증명

:::idea
$P_Ku(s)$의 식은 모두 연속함수이므로 $K \to \infty$의 극한만 다루면 된다. 소산은 단조 수렴 정리로, 합성한 식은 지배 수렴 정리로 얻는다. 연속함수의 열에서는 두 정리의 표현이 식으로 정해진다. 아래반연속은 유한 개의 좌표에서 극한을 잡은 뒤 $K$를 키워 얻는다.
:::

:::hint
$\lVert h \rVert^2 - \sum_{k \le K}c_k(h)^2$을 $\mathsf{E}(h)$와 $\lambda_{K+1}$로 눌러 보세요.
:::

:::proof
$h \in H$이면 파스발 항등식에 의해 $\lVert h \rVert^2 = \sum_kc_k(h)^2$이고, $\lambda_k$가 커지므로
$$
\lVert h - P_Kh \rVert^2 \le \frac{\mathsf{E}(h)}{\lambda_{K+1}} \qquad (*)
$$
이다. $h \in V$이면 $\lVert h - P_Kh \rVert_V^2 = \sum_{k > K}\lambda_kc_k(h)^2$은 수렴하는 급수의 꼬리이므로 $0$으로 수렴한다.

**1의 증명.** (i) 약하게 연속이면 $c_k(u(s))$는 연속이다. 거꾸로 모든 $c_k(u(s))$가 연속이고 $\lVert u \rVert \le R$라 하자. $h \in H$, $\varepsilon > 0$에 대하여 $\lVert h - P_Kh \rVert < \varepsilon$인 $K$를 잡으면
$$
\begin{aligned}
&|\langle u(s) - u(a), h \rangle| \\
&\quad \le \sum_{k=1}^{K}|c_k(h)||c_k(u(s)) - c_k(u(a))| \\
&\qquad + 2R\varepsilon
\end{aligned}
$$
이고, 오른쪽의 합은 $s \to a$일 때 $0$으로 수렴한다.

(ii) $\mathsf{E}(P_K(\alpha u + v)) \le 2\alpha^2\mathsf{E}(P_Ku) + 2\mathsf{E}(P_Kv)$이므로 $\mathcal{W}_T$는 벡터공간이다. 시작하는 시각을 옮겨도 세 조건은 그대로 성립한다. $u \in C([0, T]; V)$이면 $\lVert u(s) \rVert_V$는 $[0, T]$에서 연속이므로 유계이고, $\mathsf{E}(P_Ku(s)) \le \lVert u(s) \rVert_V^2$이며 $\lVert u(s) \rVert \le \lambda_1^{-1/2}\lVert u(s) \rVert_V$이다.

**2의 증명.** $S_K(s) = \mathsf{E}(P_Ku(s))$는 연속이고 $S_K \le S_{K+1}$이며 적분은 유계이다. 연속함수의 열이므로 [[lebesgue-monotone-convergence-theorem|르베그 적분의 단조 수렴 정리]]의 (3)에 의해 그 (1)을 쓸 수 있다. $(S_K(s))$가 유계가 아닌 $s$의 집합이 $Z_u$이고, (1)의 (iv)에 의해 영집합이며 그 영 덮개열이 $(S_K)$로 정해진다. (1)의 (iii)에 의해 극한 $\lVert u(s) \rVert_V^2$은 적분가능하고 적분은 $\int_0^TS_K$의 극한, 곧 상한이다. $[a, b]$에서도 같고, $\int_a^bS_K$는 둘째 급수의 부분합이다. (iii)에서는 $S_K^p$에 같은 정리를 쓴다.

**3의 증명.** $s$를 $P_Ku_i(s) = \sum_{k \le K}c_k(u_i(s))e_k$로 보내는 함수 $[0, T] \to V$는 연속이므로 $g_K$는 연속이다. $Z' = Z \cup Z_{u_1} \cup \dots \cup Z_{u_r}$은 영집합이다. $s \in [0, T] - Z'$이면 $V$에서 $P_Ku_i(s) \to u_i(s)$이므로 $g_K(s) \to g(s)$이고 $|g_K(s)| \le h(s)$이다. 연속함수의 열이므로 [[lebesgue-dominated-convergence-theorem|르베그 적분의 지배 수렴 정리와 파투 보조정리]]의 (3)에 의해 그 (2)의 (i)을 쓸 수 있다. 이것이 (i)이다. $|\int g_K| \le \int h$이므로 극한도 그렇다.

(ii) 유한 개의 영집합에 영 덮개열이 하나씩 주어져 있으면 ℝ 의 영집합의 (4)가 그 합집합의 영 덮개열을 정한다(남는 번호에는 마지막 것을 되풀이한다). 지배 수렴 정리의 (2)의 (i)에 의해 $g$의 표현은 $(g_K)$의 표준 표현들과 $h$의 표현, $Z'$의 영 덮개열로 정해지고, $(g_K)$는 $\Phi$와 $u_i$로 정해진다. 이 규칙을 $j$마다 쓰면 표현족이 된다. $u_1, \dots, u_r$은 $j$에 따라 달라도 된다.

(iii) $\lVert P_Ku_i(s) \rVert_V \le \lVert u_i(s) \rVert_V$이므로 $Z = Z_{u_1} \cup \dots \cup Z_{u_r}$과 적힌 $h$로 가정이 성립한다. 2에 의해 $h$의 표현과 $Z$의 영 덮개열도 $C$와 $u_i$로 정해진다.

**4의 증명.** $d_k(s) = \lim_mc_k(u_m(s))$로 두면 $d_k$는 연속함수의 고른 극한이므로 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]). 모든 $K$에서 $\sum_{k \le K}d_k(s)^2 = \lim_m\sum_{k \le K}c_k(u_m(s))^2 \le R^2$이므로 정규직교 기저의 (3)에 의해 $c_k(u(s)) = d_k(s)$인 $u(s) \in H$가 정확히 하나 있고 $\lVert u(s) \rVert \le R$이다. $e_k$들의 생성은 조밀하므로 [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (4)의 (i)과 (3)의 (ii)에서 (i)이 나온다.

모든 $K$에서
$$
\begin{aligned}
\mathsf{E}(P_Ku(s)) &= \lim_{m \to \infty}\mathsf{E}(P_Ku_m(s)) \\
&\le \liminf_{m \to \infty}\mathsf{E}(u_m(s))
\end{aligned}
$$
이고 $K$를 키우면 (ii)의 앞부분이다. 유한 개의 연속함수가 고르게 수렴하므로 $\int_a^b\mathsf{E}(P_Ku) = \lim_m\int_a^b\mathsf{E}(P_Ku_m)$이고, 이것은 $\liminf_m\int_a^b\lVert u_m \rVert_V^2$ 이하이다. $[a, b] = [0, T]$로 두면 $u \in \mathcal{W}_T$이고, $K$에 대한 상한을 잡으면 2에 의해 (ii)의 뒷부분이다.

**5의 증명.** $w_m = u_m - u \in \mathcal{W}_T$이고 $\mathsf{E}(w_m(s)) \le 2\mathsf{E}(u_m(s)) + 2\mathsf{E}(u(s))$이므로 $\int_0^T\lVert w_m \rVert_V^2 \le 4M$이다. $\lVert w_m(s) \rVert^2$과 $\lVert w_m(s) \rVert$는 3에 의해 적분가능하다. $(*)$에서
$$
\begin{aligned}
\lVert w_m(s) \rVert^2 &\le \sum_{k=1}^{K}c_k(w_m(s))^2 \\
&\quad + \frac{\mathsf{E}(w_m(s))}{\lambda_{K+1}}
\end{aligned}
$$
이므로 적분하면 부등식을 얻는다. $\varepsilon > 0$이면 $4M/\lambda_{K+1} < \varepsilon$인 $K$를 잡고 $m$을 키워 왼쪽을 $2\varepsilon$보다 작게 할 수 있다. $\lVert w_m \rVert \le \varepsilon + \lVert w_m \rVert^2/(4\varepsilon)$이므로 $\int_0^T\lVert w_m \rVert \to 0$이다. 마지막으로
$$
\begin{aligned}
&|B(u_m, u_m) - B(u, u)| \\
&\quad = |B(w_m, u_m) + B(u, w_m)| \\
&\quad \le 2CR\lVert w_m \rVert
\end{aligned}
$$
이다. $B$의 값은 $H$의 두 원소에 대하여 연속이므로 이 식들도 3에 의해 적분가능하다.

**6의 증명.** $u(a)$를 $h$로 써서
$$
\begin{aligned}
&\lVert u(s) - u(a) \rVert^2 \\
&\quad = \lVert u(s) \rVert^2 - 2\langle u(s), u(a) \rangle \\
&\qquad + \lVert u(a) \rVert^2
\end{aligned}
$$
이다. 가운데 항은 $-2\lVert u(a) \rVert^2$으로 수렴하므로 왼쪽의 상극한은 $0$ 이하이다.
:::

## 예시와 반례

:::example[계수가 지수적으로 줄어드는 함수]
$u_0 \in H$의 계수가 $a_k$이고 $u(s) = \sum_ke^{-\lambda_ks}a_ke_k$라 합니다. $\lVert u(s) \rVert \le \lVert u_0 \rVert$이고
$$
\begin{aligned}
&\lambda_k\int_0^Te^{-2\lambda_ks}a_k^2\,ds \\
&\quad = \tfrac12(1 - e^{-2\lambda_kT})a_k^2
\end{aligned}
$$
이므로 (2)에 의해 $\int_0^T\lVert u \rVert_V^2 \le \frac12\lVert u_0 \rVert^2$입니다. $u_0 \notin V$이면 $Z_u = \{0\}$입니다. 처음 시각에는 소산이 무한하지만 조금만 지나면 유한하고, 전체 적분은 처음 에너지의 절반을 넘지 않습니다.
:::

:::counterexample[약하게 연속이고 소산이 유한하지만 연속이 아닌 함수]
$\lambda_k = \sqrt k$라 합니다. $u(0) = 0$으로 두고, $k \ge 1$이고 $\frac{1}{k+1} \le s \le \frac1k$이며 $s \le T = 1$일 때
$$
\begin{gathered}
\theta = \tfrac{\pi}{2}k(k + 1)\Bigl(s - \tfrac{1}{k+1}\Bigr), \\
u(s) = \cos\theta\,e_{k+1} + \sin\theta\,e_k
\end{gathered}
$$
로 둡니다. $s = \frac1k$에서 $u = e_k$이므로 잘 이어집니다. 좌표 $c_k$는 $s < \frac{1}{k+1}$에서 $0$이므로 $0$에서도 연속입니다. 소산은
$$
\int_0^1\lVert u \rVert_V^2 \le \sum_{k=1}^{\infty}\frac{\sqrt{k+1}}{k(k+1)} < \infty
$$
이므로 $u \in \mathcal{W}_1$입니다. 그런데 $s > 0$에서 $\lVert u(s) \rVert = 1$이고 $u(0) = 0$입니다. 번호가 무한히 큰 좌표에서 에너지가 갑자기 나타난 것이고, (6)의 가정이 $a = 0$에서 깨집니다.
:::

:::example[극한에서 소산이 줄어드는 열]
$u_m(s) = \lambda_m^{-1/2}e_m$으로 둡니다. 시각에 따르지 않는 함수입니다. 모든 $s$에서 $\lVert u_m(s) \rVert_V = 1$이므로 $\int_0^T\lVert u_m \rVert_V^2 = T$이고, 좌표는 모두 $0$으로 고르게 수렴하므로 극한은 $u = 0$입니다. (4)의 (ii)의 부등식은 $0 \le T$이고 등호가 아닙니다. 잘게 떨리는 성분이 점성에 쓴 에너지는 극한에 나타나지 않습니다. 그래도 $\int_0^T\lVert u_m \rVert^2 = T/\lambda_m$은 (5)대로 $0$으로 갑니다.
:::

## 확인 질문

:::check[u 가 이 부류의 원소이면 모든 시각에 u(s) 가 V 의 원소인가?]
아닙니다. (2)는 영집합 $Z_u$를 뺀 시각에서만 말합니다. 첫 예에서 $u_0 \notin V$이면 $s = 0$이 그런 시각입니다. 그래서 $\lVert u(s) \rVert_V$가 든 식을 특정한 시각에서 쓰려면 그 시각이 $Z_u$에 들지 않는지 먼저 확인해야 합니다.
:::

:::check[λ 가 무한히 커진다는 가정을 빼면 (5)의 어디가 무너지는가?]
$4M/\lambda_{K+1}$이 작아지지 않습니다. 모든 $\lambda_k = 1$이면 $u_m(s) = e_m$은 소산의 적분이 모두 $T$이고 좌표가 $0$으로 가지만 $\int_0^T\lVert u_m \rVert^2 = T$입니다. 이 가정은 $V$가 $H$에 콤팩트하게 들어간다는 것을 수로 적은 것입니다.
:::

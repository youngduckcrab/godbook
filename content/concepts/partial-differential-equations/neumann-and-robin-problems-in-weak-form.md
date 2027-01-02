---
title: 매끄러운 영역의 노이만 문제와 로뱅 문제
title_en: Neumann and Robin Problems on Smooth Domains
aliases: [로뱅 문제의 약한 해, 비동차 노이만 문제의 약한 해, 로뱅 고윳값, 셋째 경계 조건, Robin problem, Robin eigenvalue, third boundary condition]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35J20", "35P15"]
level: grad
summary: 경계가 매끄러운 유계 열린집합에서 경계값이 아니라 바깥쪽 방향의 미분을 정하는 문제를 경계 자취를 써서 약한 꼴로 적고 푼다. 노이만 문제는 안의 자료와 경계의 자료가 균형을 이룰 때만 풀리고 로뱅 문제는 늘 풀린다는 것, 로뱅 고윳값이 노이만 고윳값과 디리클레 고윳값 사이에 있다는 것, 매끄러운 약한 해가 고전적 해라는 것을 증명한다.
requires: [bounded-domain-with-smooth-boundary, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, approximation-on-smooth-domains, boundary-trace-on-smooth-domains, sobolev-space-h1, sobolev-space-h1-zero, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, weak-derivative, local-approximation-in-h1, connected-space, lax-milgram-theorem, neumann-problem-in-weak-form, neumann-eigenvalues, dirichlet-eigenvalues-of-a-bounded-open-set, eigenvalues-of-a-compactly-embedded-form, min-max-and-domain-monotonicity, classical-and-weak-solutions, stone-weierstrass-theorem, orthonormal-basis-of-a-hilbert-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "elliptic.tex 의 Neumann Problem 소절 (elliptic.tex:655–865), 예 eggNewmanBdr (elliptic.tex:2237–2356), 정리 ell_exist_th5 (elliptic.tex:3019–3045); laplace.tex 의 경계 조건의 종류 (laplace.tex:22–45)"
    checked: original
    note: "출처의 소절은 계수가 매끄러운 2차 작용소에 대하여 경계의 자료가 0 인 노이만 문제의 고전적 해와 약한 해의 관계를 다룬다. 이 항목은 라플라시안만 다루는 대신 경계의 자료와 경계의 계수를 넣었다. 로뱅 조건은 laplace.tex 에서 경계 조건의 하나로 소개된다. 출처의 정리 ell_exist_th5 는 노이만 고유벡터의 정규직교 기저와 매끄러움에 대한 것이고, 여기서는 매끄러움을 말하지 않는다."
  - ref: clason-finite-element-methods
    loc: "2.2절, pp.18–22 (약한 꼴 (2.6), (2.7)과 Theorem 2.8)"
    checked: original
    note: "경계의 자료가 있는 노이만 문제와 경계의 계수가 있는 로뱅 문제의 약한 꼴을 적고, 랙스–밀그램 정리로 해가 하나 있다는 것과 크기의 어림을 얻는다. 로뱅 문제는 영차항의 계수나 경계의 계수 가운데 하나가 양수로 아래에서 눌릴 때이다. 이 항목은 영차항이 없는 방정식을 다루므로 노이만 문제에 (1)의 조건이 붙고, (2)에서는 경계의 계수가 0 이 아니기만 하면 된다."
  - ref: laugesen-spectral-theory-pde
    loc: "로뱅 문제의 약한 꼴과 고윳값 pp.36–38; 자연 경계 조건 p.43; Theorem 10.1, p.58"
    checked: original
    note: "경계의 계수가 상수인 로뱅 문제에서 고윳값의 열이 있고 무한히 커진다는 것을 얻으며, 계수가 양수이면 첫 고윳값이 양수이다. Theorem 10.1 은 최소최대 원리로 노이만, 로뱅, 디리클레 고윳값을 차례로 견준다. (3)의 (i), (iii), (iv)와 겹치고, 이 항목은 계수가 경계 위의 연속함수인 경우를 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이다. $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]]의 것이고 $\langle \mathsf{D}v, \mathsf{D}u \rangle = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle$이다. $\mathbf{L}^2(\partial\Omega)$, $J_{\partial\Omega}$, $\mathsf{M}_\beta$, 경계 자취 $\operatorname{Trc}$는 [[boundary-trace-on-smooth-domains|매끄러운 경계에서의 경계 자취]]의 것이다. $\partial_\nu u$와 $C^1(\overline{\Omega})$은 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 것이다.

**약한 꼴.** $\beta : \partial\Omega \to \mathbb{R}$는 연속이고 $\beta \ge 0$이며, $f \in \mathbf{L}^2(\Omega)$, $h \in \mathbf{L}^2(\partial\Omega)$라 하자. $v, u \in \mathbf{H}^1(\Omega)$에 대하여
$$
a_\beta(v, u) = \langle \mathsf{D}v, \mathsf{D}u \rangle + \langle \operatorname{Trc} v, \mathsf{M}_\beta\operatorname{Trc} u \rangle
$$
로 둔다. 모든 $v \in \mathbf{H}^1(\Omega)$에서
$$
a_\beta(v, u) = \langle v, f \rangle + \langle \operatorname{Trc} v, h \rangle
$$
인 $u \in \mathbf{H}^1(\Omega)$를 문제
$$
\begin{aligned}
-\operatorname{lap} u &= f \quad \text{($\Omega$에서)}, \\
\partial_\nu u + \beta u &= h \quad \text{($\partial\Omega$에서)}
\end{aligned}
$$
의 **약한 해**라 한다. $\beta = 0$이면 **노이만 문제**(Neumann problem), $\beta \ne 0$이면 **로뱅 문제**(Robin problem)라 한다. $\beta \ne 0$은 값이 $0$이 아닌 점이 있다는 뜻이다. $\beta = 0$이고 $h = 0$이면 [[neumann-problem-in-weak-form|약한 꼴의 노이만 문제]]의 것과 같다.

다음이 성립한다.

1. (노이만 문제) $\Omega$가 [[connected-space|연결]]이고 $\beta = 0$이라 하자. 약한 해가 있는 것은 정확히
   $$
   \langle J_\Omega1, f \rangle + \langle J_{\partial\Omega}1, h \rangle = 0
   $$
   일 때이다. 이때 두 약한 해의 차는 상수함수가 주는 원소이고, 평균이 $0$인 약한 해는 정확히 하나이다.
2. (로뱅 문제) $\Omega$가 연결이고 $\beta \ne 0$이면 모든 $f$, $h$에 대하여 약한 해 $u$가 정확히 하나 있고, $\Omega$와 $\beta$만으로 정해지는 실수 $C$가 있어
   $$
   \lVert u \rVert_{\mathbf{H}^1} \le C\bigl(\lVert f \rVert + \lVert h \rVert\bigr)
   $$
   이다.
3. (고윳값) 모든 $v \in \mathbf{H}^1(\Omega)$에서 $a_\beta(v, e) = \lambda\langle v, e \rangle$인 $0$이 아닌 $e \in \mathbf{H}^1(\Omega)$가 있는 실수 $\lambda$를 $\beta$의 **로뱅 고윳값**(Robin eigenvalue), $e$를 그 고유벡터라 하자. $\Omega$는 연결이 아니어도 된다.
   - (i) 로뱅 고윳값을 고유벡터의 공간의 차원만큼 되풀이하여 작은 것부터 늘어놓은 수열 $(\lambda_k(\beta))_{k \in \mathbb{N}}$이 있고, 모두 $0$ 이상이며 무한히 커진다. 고유벡터로 이루어진 $\mathbf{L}^2(\Omega)$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]가 있다.
   - (ii) $0 \le \beta \le \gamma$이고 $\gamma$도 연속이면 모든 $k$에서 $\lambda_k(\beta) \le \lambda_k(\gamma)$이다.
   - (iii) [[neumann-eigenvalues|노이만 고윳값]] $\mu_k(\Omega)$와 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]] $\lambda_k(\Omega)$에 대하여 $\mu_k(\Omega) = \lambda_k(0) \le \lambda_k(\beta) \le \lambda_k(\Omega)$이다.
   - (iv) $\Omega$가 연결이고 $\beta \ne 0$이면 $\lambda_1(\beta) > 0$이다.
4. (고전적 해) $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$이고, $f_0 \in \mathcal{R}^2(\Omega)$와 $h_0 : \partial\Omega \to \mathbb{R}$가 연속이라 하자. $J_\Omega u$가 $f = J_\Omega f_0$, $h = J_{\partial\Omega}h_0$인 문제의 약한 해인 것은 정확히 $\Omega$의 모든 점에서 $-\operatorname{lap} u = f_0$이고 $\partial\Omega$의 모든 점에서 $\partial_\nu u + \beta u = h_0$일 때이다.
:::

:::english
Let $\Omega \subset \mathbb{R}^n$ be a bounded open set with smooth boundary, $\beta \ge 0$ continuous on $\partial\Omega$, $f \in \mathbf{L}^2(\Omega)$, $h \in \mathbf{L}^2(\partial\Omega)$, and $a_\beta(v, u) = \langle \mathsf{D}v, \mathsf{D}u \rangle + \langle \operatorname{Trc} v, \mathsf{M}_\beta\operatorname{Trc} u \rangle$. A **weak solution** of $-\operatorname{lap} u = f$ in $\Omega$, $\partial_\nu u + \beta u = h$ on $\partial\Omega$ is $u \in \mathbf{H}^1(\Omega)$ with $a_\beta(v, u) = \langle v, f \rangle + \langle \operatorname{Trc} v, h \rangle$ for all $v \in \mathbf{H}^1(\Omega)$. The problem is the **Neumann problem** if $\beta = 0$ and the **Robin problem** if $\beta$ is not identically zero.

1. If $\Omega$ is connected and $\beta = 0$, a weak solution exists if and only if $\langle J_\Omega1, f \rangle + \langle J_{\partial\Omega}1, h \rangle = 0$; two weak solutions differ by a constant, and exactly one has mean zero.
2. If $\Omega$ is connected and $\beta$ is not identically zero, there is exactly one weak solution for all $f$, $h$, and $\lVert u \rVert_{\mathbf{H}^1} \le C(\lVert f \rVert + \lVert h \rVert)$ with $C$ depending only on $\Omega$ and $\beta$.
3. ($\Omega$ need not be connected.) The **Robin eigenvalues** of $\beta$, repeated according to multiplicity, form a sequence $0 \le \lambda_1(\beta) \le \lambda_2(\beta) \le \cdots$ tending to infinity, with an orthonormal basis of $\mathbf{L}^2(\Omega)$ consisting of eigenvectors. They are monotone in $\beta$, and $\mu_k(\Omega) = \lambda_k(0) \le \lambda_k(\beta) \le \lambda_k(\Omega)$. If $\Omega$ is connected and $\beta$ is not identically zero, $\lambda_1(\beta) > 0$.
4. Let $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$, and let $f_0 \in \mathcal{R}^2(\Omega)$ and $h_0$ on $\partial\Omega$ be continuous. Then $J_\Omega u$ is a weak solution for $f = J_\Omega f_0$, $h = J_{\partial\Omega}h_0$ if and only if $-\operatorname{lap} u = f_0$ in $\Omega$ and $\partial_\nu u + \beta u = h_0$ on $\partial\Omega$.
:::

## 직관

$u$를 방 안의 정상 상태의 온도, $f$를 난로라 하면 $-\partial_\nu u$는 벽을 지나 나가는 열입니다. 노이만 조건은 벽마다 드나드는 열의 양을 정합니다. 로뱅 조건 $\partial_\nu u = h - \beta u$는 벽의 온도가 높을수록 열이 더 많이 나간다는 뜻이고, $\beta$는 벽이 열을 얼마나 잘 통과시키는지를 나타냅니다.

노이만 문제에서 풀리는 조건이 나오는 까닭을 이 그림에서 볼 수 있습니다. 안에서 생긴 열과 벽으로 들어온 열의 합이 $0$이 아니면 온도가 계속 오르거나 내리므로 정상 상태가 없습니다. 합이 $0$이면 정상 상태가 있지만, 온도의 기준점이 정해지지 않아 상수만큼의 자유가 남습니다. 로뱅 문제에서는 온도가 알맞게 오르면 나가는 열이 들어오는 열과 맞추어지므로 언제나 정상 상태가 하나 있습니다.

약한 꼴에서는 경계 조건이 시험하는 원소를 제한하는 데 쓰이지 않고 식 안에 들어 있습니다. $v$를 $\mathbf{H}^1(\Omega)$ 전체에서 움직이면 안쪽의 방정식과 경계의 조건이 한꺼번에 나옵니다. (4)가 그 말을 확인합니다.

## 증명

:::idea
(1)과 (2)는 형식 $a_\beta$가 강압적이라는 것을 보여 랙스–밀그램 정리를 쓰는 것입니다. (1)에서는 평균이 $0$인 원소의 공간에서 강압적입니다. (2)에서는 $u$를 평균과 나머지로 나누고, 평균의 크기를 경계의 항으로 누릅니다.
:::

:::hint
$u = c + w$이고 $c$가 상수, $w$의 평균이 $0$이라 합시다. $w$는 기울기로 누를 수 있습니다. $\beta \ne 0$일 때 $c$는 무엇으로 누를 수 있을까요?
:::

:::hint
(4)에서 먼저 $\Omega$의 안쪽에만 있는 시험함수를 넣어 방정식을 얻으세요. 그다음에 그린의 첫째 항등식을 쓰면 경계의 적분만 남습니다.
:::

:::proof
**1의 증명.** $v = J_\Omega1$을 약한 꼴에 넣으면 왼쪽이 $0$이고 $\operatorname{Trc}(J_\Omega1) = J_{\partial\Omega}1$이므로 조건이 필요하다. 거꾸로 조건이 성립한다고 하자. $W = \{w \in \mathbf{H}^1(\Omega) : \langle w, J_\Omega1 \rangle = 0\}$은 $\mathbf{H}^1(\Omega)$의 닫힌 부분공간이다. [[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (4)의 $C_\Omega$에 대하여 $w \in W$이면
$$
\lVert w \rVert_{\mathbf{H}^1}^2 \le (1 + C_\Omega^2)\langle \mathsf{D}w, \mathsf{D}w \rangle
$$
이므로 형식 $\langle \mathsf{D}v, \mathsf{D}u \rangle$는 $W$에서 유계이고 강압적이다. $v$를 $\langle v, f \rangle + \langle \operatorname{Trc} v, h \rangle$로 보내는 $\ell$은 경계 자취의 (2)에 의해 $\mathbf{H}^1(\Omega)$의 유계 범함수이므로, [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 모든 $w \in W$에서 $\langle \mathsf{D}w, \mathsf{D}u \rangle = \ell(w)$인 $u \in W$가 정확히 하나 있다. $v \in \mathbf{H}^1(\Omega)$의 평균을 $\overline{v}$라 하면 $v - \overline{v}J_\Omega1 \in W$이고, $\langle \mathsf{D}(J_\Omega1), \mathsf{D}u \rangle = 0 = \ell(J_\Omega1)$이므로 $\langle \mathsf{D}v, \mathsf{D}u \rangle = \ell(v)$이다. 곧 $u$는 약한 해이다.

두 약한 해의 차 $z$는 모든 $v$에서 $\langle \mathsf{D}v, \mathsf{D}z \rangle = 0$을 만족한다. $v = z$를 넣으면 $\mathsf{D}z = 0$이므로 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (3)에 의해 $z$는 상수함수가 주는 원소이다. 상수함수가 주는 원소를 더해도 약한 해이므로, 평균이 $0$인 약한 해는 정확히 하나이다.

**2의 증명.** 경계 자취의 (2)와 (8)의 (i)에 의해 $a_\beta$는 유계이다. 강압적이라는 것을 보인다. $u \in \mathbf{H}^1(\Omega)$의 평균을 $s$, $w = u - sJ_\Omega1$이라 하고, $g \in \mathbf{L}^2(\partial\Omega)$에서 $Q(g) = \langle g, \mathsf{M}_\beta g \rangle$로 쓴다. 경계 자취의 (8)의 (i)에 의해 $Q \ge 0$이고 $\mathsf{M}_\beta$는 대칭이므로 $Q(g - g') \le Q(g - g') + Q(g + g') = 2Q(g) + 2Q(g')$이다. $b = \int_{\partial\Omega}\beta\,d\sigma$로 두면 $\beta \ge 0$이고 $\beta \ne 0$이므로 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (1)에 의해 $b > 0$이고
$$
\begin{aligned}
s^2b &= Q(\operatorname{Trc}(sJ_\Omega1)) \\
&\le 2Q(\operatorname{Trc} u) + 2Q(\operatorname{Trc} w)
\end{aligned}
$$
이다. 어림과 콤팩트 포함의 (4)에 의해 $\lVert w \rVert \le C_\Omega\lVert \mathsf{D}u \rVert$이고 $\mathsf{D}w = \mathsf{D}u$이므로, 경계 자취의 (2)에 의해 $Q(\operatorname{Trc} w) \le C_1\lVert \mathsf{D}u \rVert^2$인 실수 $C_1$이 있다. 따라서
$$
\begin{aligned}
\lVert u \rVert^2 &= s^2\lVert J_\Omega1 \rVert^2 + \lVert w \rVert^2 \\
&\le C_2\bigl(\lVert \mathsf{D}u \rVert^2 + Q(\operatorname{Trc} u)\bigr) \\
&= C_2\,a_\beta(u, u)
\end{aligned}
$$
인 실수 $C_2$가 있다. 상수는 $\Omega$와 $\beta$만으로 정해진다. 그러므로 $a_\beta(u, u) \ge (1 + C_2)^{-1}\lVert u \rVert_{\mathbf{H}^1}^2$이다. 랙스–밀그램 정리의 (3)을 쓰고, 범함수 $\ell$의 노름이 $\lVert f \rVert + \lVert h \rVert$의 상수배 이하라는 것을 쓰면 (2)가 나온다.

**3의 증명.** $V = \mathbf{H}^1(\Omega)$, $H = \mathbf{L}^2(\Omega)$, $\iota$를 포함사상, $a(v, u) = a_\beta(v, u) + \langle v, u \rangle$라 하자. $\iota$는 단사이고 어림과 콤팩트 포함의 (3)에 의해 콤팩트 작용소이다. $a$는 유계이고 대칭이며 $a(u, u) \ge \lVert u \rVert_{\mathbf{H}^1}^2$이다. $V$는 가분이고 무한차원이다. 그러므로 $(V, a, \iota)$는 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 가정을 만족한다. $a(v, e) = (\lambda + 1)\langle v, e \rangle$는 $a_\beta(v, e) = \lambda\langle v, e \rangle$와 같은 말이므로, 그 목록의 수에서 $1$을 뺀 것이 $(\lambda_k(\beta))$이다. $a_\beta(e, e) \ge 0$이므로 모두 $0$ 이상이다. $\mathbf{H}^1(\Omega)$는 $\mathbf{L}^2(\Omega)$에서 조밀하므로 그 항목의 (1)–(3)에서 (i)이 나온다.

(ii) $\beta \le \gamma$이면 경계 자취의 (8)의 (i)을 $\gamma - \beta$에 쓸 때 $a_\beta(v, v) \le a_\gamma(v, v)$이다. [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (2)를 항등사상에 쓴다.

(iii) $\beta = 0$이면 정의에 의해 $\lambda_k(0) = \mu_k(\Omega)$이고, (ii)에 의해 $\lambda_k(0) \le \lambda_k(\beta)$이다. $v \in \mathbf{H}^1_0(\Omega)$이면 경계 자취의 (4)에 의해 $\operatorname{Trc} v = 0$이므로 $a_\beta(v, v) = \langle \mathsf{D}v, \mathsf{D}v \rangle$이다. [[sobolev-space-h1-zero|𝐇¹₀(Ω)]]에서 형식 $\langle \mathsf{D}v, \mathsf{D}u \rangle + \langle v, u \rangle$의 목록은 $(\lambda_k(\Omega) + 1)$이므로, 최소최대 원리와 영역의 단조성의 (2)를 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{H}^1(\Omega)$에 쓰면 $\lambda_k(\beta) \le \lambda_k(\Omega)$이다.

(iv) $\lambda_1(\beta) = 0$이고 $e$가 그 고유벡터이면 $a_\beta(e, e) = 0$인데, (2)의 증명에서 $a_\beta(e, e) \ge (1 + C_2)^{-1}\lVert e \rVert_{\mathbf{H}^1}^2 > 0$이므로 모순이다.

**4의 증명.** $J_\Omega u$가 약한 해라 하자. $\varphi \in C_c^1(\Omega)$이면 $\operatorname{Trc}(J_\Omega\varphi) = 0$이므로 $J_\Omega u$는 $\Omega$에서 $-\operatorname{lap} u = J_\Omega f_0$을 약한 꼴로 만족하고, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (2)에 의해 $\Omega$의 모든 점에서 $-\operatorname{lap} u = f_0$이다. $\Omega$는 유계이므로 상수함수 $1$도 $\mathcal{R}^2(\Omega)$의 원소이고, [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1)에 의해 $f_0$은 절대적분가능하다. 발산 정리와 그린 항등식의 (3)에 의해 모든 $v \in C^1(\overline{\Omega})$에서
$$
\begin{aligned}
&\langle \mathsf{D}(J_\Omega v), \mathsf{D}(J_\Omega u) \rangle \\
&\quad = \int_\Omega vf_0 + \int_{\partial\Omega} v\,\partial_\nu u\,d\sigma
\end{aligned} \qquad (*)
$$
이다. 이것을 약한 꼴에서 빼면 $e = \partial_\nu u + \beta u - h_0$에 대하여 $\int_{\partial\Omega} ve\,d\sigma = 0$이다. $e$는 연속이므로 [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 다항식으로 $\partial\Omega$에서 고르게 어림된다. 다항식은 $v$로 넣을 수 있으므로 극한에서 $\int_{\partial\Omega} e^2\,d\sigma = 0$이고, 매끄러운 경계 위의 적분의 (1)에 의해 $e = 0$이다.

거꾸로 두 식이 성립하면 $(*)$와 경계의 식에 의해 $v \in C^1(\overline{\Omega})$가 주는 원소에서 약한 꼴의 식이 성립한다. 이런 원소는 어림과 콤팩트 포함의 (1)에 의해 $\mathbf{H}^1(\Omega)$에서 조밀하고 두 쪽은 연속이므로 모든 $v \in \mathbf{H}^1(\Omega)$에서 성립한다.
:::

## 예시와 반례

:::example[공에서 로뱅 문제 풀기]
$\Omega = B(0, R)$에서 $\beta$가 양의 상수일 때 $-\operatorname{lap} u = 1$, $\partial_\nu u + \beta u = 0$을 풉니다. 모든 자료가 회전에 대하여 변하지 않으므로 $u$를 $r = \lVert x \rVert$의 함수로 찾습니다. $\operatorname{lap}(r^2) = 2n$이므로 $u = c - \frac{r^2}{2n}$은 방정식을 만족합니다. $r = R$에서 $\partial_\nu u = -\frac{R}{n}$이므로 경계 조건은 $-\frac{R}{n} + \beta\bigl(c - \frac{R^2}{2n}\bigr) = 0$입니다. 따라서
$$
u(x) = \frac{R^2 - r^2}{2n} + \frac{R}{n\beta}
$$
이고, (2)와 (4)에 의해 이것이 하나뿐인 약한 해입니다. $\beta$가 커지면 경계에서 $0$인 해 $\frac{R^2 - r^2}{2n}$에 가까워집니다. $\beta$가 $0$으로 가면 한없이 커지는데, 이것은 $f = 1$, $h = 0$인 노이만 문제에 해가 없다는 (1)과 맞습니다.
:::

:::example[노이만 문제의 균형 맞추기]
같은 공에서 $-\operatorname{lap} u = 1$, $\partial_\nu u = h_0$이고 $h_0$이 상수라 합니다. (1)의 조건은 $\operatorname{vol}(\Omega) + h_0|\partial\Omega| = 0$이고 $|\partial\Omega| = \frac{n}{R}\operatorname{vol}(\Omega)$이므로 $h_0 = -\frac{R}{n}$입니다. 이때의 해는 $c - \frac{r^2}{2n}$이고 $c$는 아무 수여도 됩니다. 다른 $h_0$에서는 해가 없습니다.
:::

:::counterexample[β 가 음수이면 (2)가 깨질 수 있다]
$\Omega = (0, 1)$이고 두 끝점에서 $\beta = -2$라 합니다. $u(x) = 1 - 2x$는 $u'' = 0$입니다. 왼쪽 끝에서 $\partial_\nu u = -u'(0) = 2$이고 $\beta u = -2$이며, 오른쪽 끝에서 $\partial_\nu u = u'(1) = -2$이고 $\beta u = 2$입니다. 그러므로 $f = 0$, $h = 0$인데 $0$이 아닌 해가 있습니다.
:::

:::counterexample[연결이 아니면 (1)의 조건이 모자란다]
$\Omega$가 폐포가 만나지 않는 두 공의 합집합이고 $f$가 한 공에서 $1$, 크기가 같은 다른 공에서 $-1$이며 $h = 0$이라 합니다. (1)의 식은 성립하지만 노이만 문제의 해는 없습니다. 한 공에서만 $1$인 함수를 $v$로 넣으면 왼쪽은 $0$이고 오른쪽은 그 공의 부피이기 때문입니다. 연결이 아닐 때는 연결성분마다 균형이 맞아야 합니다. (2)에서도 $\beta$가 한 성분의 경계에서만 $0$이 아니면 다른 성분에서는 노이만 문제가 됩니다.
:::

## 확인 질문

:::check[로뱅 문제에서 β 가 경계의 작은 부분에서만 양수여도 해가 하나뿐인가?]
$\Omega$가 연결이면 그렇습니다. 증명에서 쓴 것은 $\int_{\partial\Omega}\beta\,d\sigma > 0$뿐입니다. 열이 빠져나갈 벽이 조금이라도 있으면 온도의 기준이 정해집니다. 다만 그 부분이 작을수록 (2)의 상수 $C$는 커질 수 있습니다.
:::

:::check[경계에서 u = g 라는 조건은 왜 v 를 𝐇¹(Ω) 전체에서 움직이는 꼴로 적지 않는가?]
그 조건에서는 경계를 지나는 흐름 $\partial_\nu u$를 모릅니다. $v$가 경계에서 $0$이 아니면 식에 모르는 항 $\int_{\partial\Omega} v\,\partial_\nu u\,d\sigma$가 남으므로, 경계 자취가 $0$인 $v$만 써서 이 항을 없앱니다. 대신 $u$의 경계 자취를 따로 정합니다. 노이만 조건과 로뱅 조건에서는 $\partial_\nu u$를 알거나 $u$로 나타낼 수 있으므로 식에 그대로 넣습니다.
:::

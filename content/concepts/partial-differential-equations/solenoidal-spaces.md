---
title: 발산이 없는 벡터장의 공간 H 와 V
title_en: The Spaces H and V of Solenoidal Vector Fields
aliases: [솔레노이드 벡터장의 공간, 발산이 없는 시험함수의 폐포, 흐름의 틀, solenoidal spaces, divergence-free vector fields]
kind: definition
field: partial-differential-equations
msc: ["35Q30", "76D05", "46E35"]
level: grad
summary: "발산이 없는 매끄러운 벡터장의 폐포로 공간 H 와 V 를 정한다. 경계에서 0 인 유계 영역의 경우와 주기 상자의 경우를 함께 다룬다. 두 공간이 힐베르트 공간이고 포함사상이 콤팩트라는 것에서 고유벡터로 이루어진 정규직교 기저를 얻고, 주기 상자에서는 그 기저를 삼각함수로 적는다."
requires: [open-set-in-metric-space, norm-in-inner-product-space, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, vector-fields-and-forms, interior-and-closure, hilbert-space, separable-normed-space, compact-operator, rellich-theorem, poincare-friedrichs-inequality, poincare-wirtinger-inequality-on-a-box, eigenvalues-of-a-compactly-embedded-form, orthonormal-family, orthonormal-basis-of-a-hilbert-space, trigonometric-approximation-in-several-variables, gram-schmidt-process, mollification-in-l2, smooth-bump-functions, weak-derivatives-of-classical-functions, vorticity-equation]
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "1.1절 Preliminaries, 식 (1.1), (1.2) (p.7)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 에서 약하게 발산이 없는 L² 의 벡터장 전체를 H, 발산이 0 인 H¹ 의 벡터장 전체를 V 로 정한다. 이 항목은 유계 영역과 주기 상자에서 매끄러운 벡터장의 폐포로 정한다. (1)–(6)의 증명은 이 사이트에서 썼다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "1절 (p.3)"
    checked: original
    note: "출처는 발산이 0 이고 콤팩트 받침을 갖는 매끄러운 벡터장의 공간과, 𝐋ᵖ 노름에서의 그 폐포를 기호로 정한다. p = 2 로 두면 이 항목의 (D)의 𝒱(Ω) 와 H(Ω) 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이다. $v \in \mathbb{R}^n$의 [[norm-in-inner-product-space|노름]]은 $|v|$로 쓴다. 열린집합 $\Omega \subseteq \mathbb{R}^n$에 대하여 $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], 매끄러운 벡터장의 $\operatorname{div}$와 $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**벡터장의 원소.** $u = (u_1, \dots, u_n) \in \mathbf{L}^2(\Omega)^n$의 내적은 $\langle u, v \rangle = \sum_{i=1}^{n}\langle u_i, v_i \rangle$이다. 벡터장 $\varphi = (\varphi_1, \dots, \varphi_n)$이 주는 원소 $(J_\Omega\varphi_1, \dots, J_\Omega\varphi_n)$을 $J_\Omega\varphi$로 쓴다. $u, v \in \mathbf{H}^1(\Omega)^n$이면
$$
\begin{gathered}
\langle \mathsf{D}u, \mathsf{D}v \rangle = \sum_{i=1}^{n}\sum_{j=1}^{n}\langle \mathsf{D}_ju_i, \mathsf{D}_jv_i \rangle, \\
\operatorname{div} u = \sum_{i=1}^{n}\mathsf{D}_iu_i \in \mathbf{L}^2(\Omega)
\end{gathered}
$$
로 두고, $\lVert \mathsf{D}u \rVert^2 = \langle \mathsf{D}u, \mathsf{D}u \rangle$로 쓴다. $q \in \mathbf{H}^1(\Omega)$의 약한 기울기 $\mathsf{D}q$는 $\mathbf{L}^2(\Omega)^n$의 원소이다.

**(D) 유계 영역의 틀.** $\Omega \subset \mathbb{R}^n$이 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이라 하자.
$$
\begin{aligned}
\mathcal{V}(\Omega) = \{&\varphi \in C_c^\infty(\Omega)^n : \\
&\operatorname{div}\varphi = 0\}
\end{aligned}
$$
으로 둔다. $\{J_\Omega\varphi : \varphi \in \mathcal{V}(\Omega)\}$의 $\mathbf{L}^2(\Omega)^n$에서의 [[interior-and-closure|폐포]]를 $H(\Omega)$, $\mathbf{H}^1(\Omega)^n$에서의 폐포를 $V(\Omega)$로 쓴다.

**(P) 주기 상자의 틀.** $\Omega = Q = \{x : \text{모든 } j\text{에서 } 0 < x_j < 2\pi\}$라 하자. 이 강의에서 **주기 다항식**은 주기가 $2\pi$인 $n$변수 [[trigonometric-approximation-in-several-variables|실삼각다항식]]을 뜻한다. 주기 다항식 $P$를 $Q$로 제한한 함수가 주는 원소를 $J_QP$로 쓰고, 그런 원소 전체의 $\mathbf{H}^1(Q)$에서의 폐포를 $\mathbf{H}^1_{\mathrm{per}}(Q)$로 쓴다. 성분이 모두 주기 다항식이고 $\int_Q\varphi_i = 0$($1 \le i \le n$), $\operatorname{div}\varphi = 0$인 벡터장 $\varphi$ 전체의 집합을 $\mathcal{V}_{\mathrm{per}}$라 하고, 이들이 주는 원소의 집합의 $\mathbf{L}^2(Q)^n$에서의 폐포를 $H_{\mathrm{per}}$, $\mathbf{H}^1(Q)^n$에서의 폐포를 $V_{\mathrm{per}}$로 쓴다.

두 틀에서 함께 성립하는 것을 말할 때는 $(\mathcal{V}, V, H)$로 (D)에서는 $(\mathcal{V}(\Omega), V(\Omega), H(\Omega))$를, (P)에서는 $(\mathcal{V}_{\mathrm{per}}, V_{\mathrm{per}}, H_{\mathrm{per}})$를 뜻한다. $H$에는 $\mathbf{L}^2(\Omega)^n$의 내적을, $V$에는 내적 $\langle \mathsf{D}u, \mathsf{D}v \rangle$를 준다. 다음이 성립한다.

1. (힐베르트 공간) $H$와 $V$는 [[separable-normed-space|가분]]이고 무한차원인 [[hilbert-space|힐베르트 공간]]이다. $V \subseteq H$이고 $V$는 $H$에서 조밀하며, 포함사상 $V \to H$는 [[compact-operator|콤팩트 작용소]]이다. $V$에서 노름 $\lVert \mathsf{D}u \rVert$와 $\mathbf{H}^1(\Omega)^n$의 노름은 서로 상수배로 눌린다.
2. (고유벡터의 기저) 실수 $0 < \lambda_1 \le \lambda_2 \le \cdots$와 $e_1, e_2, \dots \in V$가 있어 $\{e_k\}$는 $H$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이고, 모든 $k$와 $v \in V$에서
   $$
   \langle \mathsf{D}v, \mathsf{D}e_k \rangle = \lambda_k\langle v, e_k \rangle
   $$
   이다. $\lambda_k$는 무한히 커지고, 수열 $(\lambda_k)$는 틀만으로 정해진다. 이런 $(e_k)$ 하나를 정하고 $h \in H$에 대하여 $c_k(h) = \langle h, e_k \rangle$로 쓴다.
   - (i) $h \in H$가 $V$의 원소인 것은 정확히 $\sum_{k=1}^{\infty}\lambda_kc_k(h)^2 < \infty$일 때이고, 그때 이 합은 $\lVert \mathsf{D}h \rVert^2$이다.
   - (ii) $v \in V$이면 $\lambda_1\lVert v \rVert^2 \le \lVert \mathsf{D}v \rVert^2$이다.
   - (iii) $P_Kh = \sum_{k=1}^{K}c_k(h)e_k$로 두면 $\lVert P_Kh \rVert \le \lVert h \rVert$이고 $K \to \infty$일 때 $H$에서 $P_Kh \to h$이다. $v \in V$이면 $\lVert \mathsf{D}P_Kv \rVert \le \lVert \mathsf{D}v \rVert$이고 $V$에서 $P_Kv \to v$이다.
3. (발산과 직교) $u \in V$이면 $\operatorname{div} u = 0$이다. $u \in H$이면 (D)에서는 모든 $q \in \mathbf{H}^1(\Omega)$, (P)에서는 모든 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$에서 $\langle u, \mathsf{D}q \rangle = 0$이다.
4. (주기 상자의 기저) $\Lambda^+$를 성분이 모두 정수이고 $0$이 아닌 벡터 $k \in \mathbb{R}^n$ 가운데 $0$이 아닌 첫 성분이 양수인 것 전체의 집합이라 하자. $k \in \Lambda^+$마다 $\{b \in \mathbb{R}^n : \langle k, b \rangle = 0\}$의 정규직교 기저 $a_{k,1}, \dots, a_{k,n-1}$을, $k$ 뒤에 표준기저를 이어 놓은 벡터들에 그람–슈미트 과정을 써서(앞의 것들의 일차결합인 벡터는 버린다) 정하고, $\gamma = \sqrt{2}\,(2\pi)^{-n/2}$으로 둔다.
   - (i) 벡터장
     $$
     \begin{gathered}
     \gamma\cos\langle k, x \rangle\,a_{k,l}, \\
     \gamma\sin\langle k, x \rangle\,a_{k,l}
     \end{gathered}
     $$
     ($k \in \Lambda^+$, $1 \le l \le n - 1$)가 주는 원소 전체는 $H_{\mathrm{per}}$의 정규직교 기저이다. 이 원소들을 $|k|$가 작은 것부터 늘어놓은 것이 (2)의 $(e_k)$의 하나이고 고윳값은 $|k|^2$이다. 특히 (P)에서 $\lambda_1 = 1$이다.
   - (ii) $u \in \mathbf{L}^2(Q)^n$이 $H_{\mathrm{per}}$의 원소인 것은 정확히 모든 $i$에서 $\langle u_i, J_Q1 \rangle = 0$이고 모든 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$에서 $\langle u, \mathsf{D}q \rangle = 0$일 때이다.
   - (iii) $V_{\mathrm{per}}$는 $\operatorname{div} u = 0$이고 모든 $i$에서 $\langle u_i, J_Q1 \rangle = 0$인 $u \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$ 전체의 집합이다.
   - (iv) $q \in \mathbf{L}^2(Q)$와 $k \in \Lambda^+$에 대하여
     $$
     \begin{aligned}
     \alpha_k(q) &= \langle q, J_Q\gamma\cos\langle k, x \rangle \rangle, \\
     \beta_k(q) &= \langle q, J_Q\gamma\sin\langle k, x \rangle \rangle
     \end{aligned}
     $$
     로 둔다. $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$인 것은 정확히 $\sum_{k \in \Lambda^+}|k|^2(\alpha_k(q)^2 + \beta_k(q)^2) < \infty$일 때이다. 그때 이 합은 $\lVert \mathsf{D}q \rVert^2$이고, 모든 $j$에서 $\langle \mathsf{D}_jq, J_Q1 \rangle = 0$, $\alpha_k(\mathsf{D}_jq) = k_j\beta_k(q)$, $\beta_k(\mathsf{D}_jq) = -k_j\alpha_k(q)$이다.
5. (기울기, 소용돌이도, 발산) (D)에서는 $u \in \mathbf{H}^1_0(\Omega)^n$, (P)에서는 $u \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$이면
   $$
   \begin{aligned}
   &\lVert \mathsf{D}u \rVert^2 = \lVert \operatorname{div} u \rVert^2 \\
   &\ + \sum_{1 \le i < j \le n}\lVert \mathsf{D}_iu_j - \mathsf{D}_ju_i \rVert^2
   \end{aligned}
   $$
   이다. 따라서 $\lVert \operatorname{div} u \rVert \le \lVert \mathsf{D}u \rVert$이고, $u \in V$이면 $\lVert \mathsf{D}u \rVert^2$은 오른쪽의 둘째 합이다. $n = 2$이면 이 합은 $\lVert \mathsf{D}_1u_2 - \mathsf{D}_2u_1 \rVert^2$ 하나이고, $n = 3$이면 약한 도함수로 적은 컬의 세 성분의 노름의 제곱의 합이다. 그래서 $u \in V$이면 약한 도함수로 적은 [[vorticity-equation|소용돌이도]]의 노름이 $\lVert \mathsf{D}u \rVert$이다.
6. ($H$는 전체가 아니다) $H \ne \mathbf{L}^2(\Omega)^n$이다. $0 \ne \psi \in C_c^\infty(\Omega)$이면 $J_\Omega\operatorname{grad}\psi$는 $0$이 아니고 $H$의 모든 원소와 직교한다.
:::

:::english
Let $n \in \{2, 3\}$, and write $|v|$ for the norm of $v \in \mathbb{R}^n$.

**Elements given by vector fields.** The inner product of $\mathbf{L}^2(\Omega)^n$ is $\langle u, v \rangle = \sum_i\langle u_i, v_i \rangle$, and $J_\Omega\varphi = (J_\Omega\varphi_1, \dots, J_\Omega\varphi_n)$ for a vector field $\varphi$. For $u, v \in \mathbf{H}^1(\Omega)^n$ put $\langle \mathsf{D}u, \mathsf{D}v \rangle = \sum_{i,j}\langle \mathsf{D}_ju_i, \mathsf{D}_jv_i \rangle$, $\operatorname{div} u = \sum_i\mathsf{D}_iu_i$ and $\lVert \mathsf{D}u \rVert^2 = \langle \mathsf{D}u, \mathsf{D}u \rangle$.

**(D) The frame of a bounded domain.** Let $\Omega \subset \mathbb{R}^n$ be a nonempty bounded open set and $\mathcal{V}(\Omega) = \{\varphi \in C_c^\infty(\Omega)^n : \operatorname{div}\varphi = 0\}$. Let $H(\Omega)$ and $V(\Omega)$ be the closures of $\{J_\Omega\varphi : \varphi \in \mathcal{V}(\Omega)\}$ in $\mathbf{L}^2(\Omega)^n$ and in $\mathbf{H}^1(\Omega)^n$.

**(P) The frame of the periodic box.** Let $\Omega = Q = (0, 2\pi)^n$. A periodic polynomial is a real trigonometric polynomial in $n$ variables with period $2\pi$; $\mathbf{H}^1_{\mathrm{per}}(Q)$ is the closure in $\mathbf{H}^1(Q)$ of the elements $J_QP$ they give. Let $\mathcal{V}_{\mathrm{per}}$ be the set of vector fields whose components are periodic polynomials with mean $0$ and whose divergence is $0$, and let $H_{\mathrm{per}}$ and $V_{\mathrm{per}}$ be the closures of the elements they give in $\mathbf{L}^2(Q)^n$ and in $\mathbf{H}^1(Q)^n$.

Write $(\mathcal{V}, V, H)$ for the triple of either frame. Give $H$ the inner product of $\mathbf{L}^2(\Omega)^n$ and $V$ the inner product $\langle \mathsf{D}u, \mathsf{D}v \rangle$.

1. (Hilbert spaces) $H$ and $V$ are separable infinite-dimensional Hilbert spaces, $V \subseteq H$ is dense in $H$, and the inclusion $V \to H$ is a compact operator. On $V$ the norm $\lVert \mathsf{D}u \rVert$ is equivalent to that of $\mathbf{H}^1(\Omega)^n$.
2. (A basis of eigenvectors) There are $0 < \lambda_1 \le \lambda_2 \le \cdots$ and $e_1, e_2, \dots \in V$ such that $\{e_k\}$ is an orthonormal basis of $H$ and $\langle \mathsf{D}v, \mathsf{D}e_k \rangle = \lambda_k\langle v, e_k \rangle$ for all $k$ and $v \in V$. The $\lambda_k$ tend to infinity and are determined by the frame. Fix such $(e_k)$ and write $c_k(h) = \langle h, e_k \rangle$ for $h \in H$.
   - (i) $h \in H$ lies in $V$ exactly when $\sum_k\lambda_kc_k(h)^2 < \infty$, and then the sum is $\lVert \mathsf{D}h \rVert^2$.
   - (ii) $\lambda_1\lVert v \rVert^2 \le \lVert \mathsf{D}v \rVert^2$ for $v \in V$.
   - (iii) With $P_Kh = \sum_{k \le K}c_k(h)e_k$ we have $\lVert P_Kh \rVert \le \lVert h \rVert$ and $P_Kh \to h$ in $H$. If $v \in V$, then $\lVert \mathsf{D}P_Kv \rVert \le \lVert \mathsf{D}v \rVert$ and $P_Kv \to v$ in $V$.
3. (Divergence and orthogonality) If $u \in V$, then $\operatorname{div} u = 0$. If $u \in H$, then $\langle u, \mathsf{D}q \rangle = 0$ for every $q \in \mathbf{H}^1(\Omega)$ in frame (D) and every $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$ in frame (P).
4. (The basis of the periodic box) Let $\Lambda^+$ be the set of nonzero $k$ with integer components whose first nonzero component is positive. For $k \in \Lambda^+$ let $a_{k,1}, \dots, a_{k,n-1}$ be an orthonormal basis of $\{b : \langle k, b \rangle = 0\}$ obtained by applying the Gram–Schmidt process to $k$ followed by the standard basis, dropping vectors that depend on the earlier ones, and let $\gamma = \sqrt{2}\,(2\pi)^{-n/2}$.
   - (i) The elements given by $\gamma\cos\langle k, x \rangle\,a_{k,l}$ and $\gamma\sin\langle k, x \rangle\,a_{k,l}$ ($k \in \Lambda^+$, $1 \le l \le n - 1$) form an orthonormal basis of $H_{\mathrm{per}}$. Listed by increasing $|k|$ they are one choice of $(e_k)$ in (2), with eigenvalues $|k|^2$. In particular $\lambda_1 = 1$ in frame (P).
   - (ii) $u \in \mathbf{L}^2(Q)^n$ lies in $H_{\mathrm{per}}$ exactly when $\langle u_i, J_Q1 \rangle = 0$ for every $i$ and $\langle u, \mathsf{D}q \rangle = 0$ for every $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$.
   - (iii) $V_{\mathrm{per}}$ is the set of all $u \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$ with $\operatorname{div} u = 0$ and $\langle u_i, J_Q1 \rangle = 0$ for every $i$.
   - (iv) For $q \in \mathbf{L}^2(Q)$ and $k \in \Lambda^+$ put $\alpha_k(q) = \langle q, J_Q\gamma\cos\langle k, x \rangle \rangle$ and $\beta_k(q) = \langle q, J_Q\gamma\sin\langle k, x \rangle \rangle$. Then $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$ exactly when $\sum_{k \in \Lambda^+}|k|^2(\alpha_k(q)^2 + \beta_k(q)^2) < \infty$. In that case the sum is $\lVert \mathsf{D}q \rVert^2$, and $\langle \mathsf{D}_jq, J_Q1 \rangle = 0$, $\alpha_k(\mathsf{D}_jq) = k_j\beta_k(q)$, $\beta_k(\mathsf{D}_jq) = -k_j\alpha_k(q)$ for every $j$.
5. (Gradient, vorticity, divergence) For $u \in \mathbf{H}^1_0(\Omega)^n$ in frame (D), and $u \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$ in frame (P),
   $$
   \begin{aligned}
   &\lVert \mathsf{D}u \rVert^2 = \lVert \operatorname{div} u \rVert^2 \\
   &\ + \sum_{1 \le i < j \le n}\lVert \mathsf{D}_iu_j - \mathsf{D}_ju_i \rVert^2.
   \end{aligned}
   $$
   Hence $\lVert \operatorname{div} u \rVert \le \lVert \mathsf{D}u \rVert$, and for $u \in V$ the number $\lVert \mathsf{D}u \rVert^2$ is the second sum. For $n = 2$ this sum is $\lVert \mathsf{D}_1u_2 - \mathsf{D}_2u_1 \rVert^2$; for $n = 3$ it is the sum of the squared norms of the three components of the curl written with weak derivatives.
6. ($H$ is not everything) $H \ne \mathbf{L}^2(\Omega)^n$. If $0 \ne \psi \in C_c^\infty(\Omega)$, then $J_\Omega\operatorname{grad}\psi$ is nonzero and orthogonal to every element of $H$.
:::

## 직관

나비에–스토크스 방정식에서 모르는 것은 속도와 압력 둘입니다. 그런데 압력에는 시각에 따른 변화를 정하는 식이 따로 없습니다. 압력은 속도의 발산이 $0$으로 남도록 그때그때 맞춰지는 힘입니다. 그래서 처음부터 발산이 없는 벡터장만 모은 공간에서 일하면 압력이 식에서 사라집니다. (3)이 그 까닭입니다. 압력의 기울기는 $H$의 모든 원소와 직교하므로, 방정식을 $H$의 원소로 시험하면 압력 항은 $0$이 됩니다.

$H$는 운동에너지가 유한한 흐름, $V$는 거기에 더해 점성이 에너지를 없애는 빠르기 $\lVert \mathsf{D}u \rVert^2$까지 유한한 흐름의 공간입니다. (2)의 기저는 흐름을 무한히 많은 수 $c_k$로 바꾸어 줍니다. 번호가 큰 성분은 잘게 떨리는 흐름이고, 같은 에너지라도 점성에 더 빨리 닳습니다.

두 틀은 벽이 있는 그릇과 벽이 없는 반복되는 공간입니다. 주기 상자에는 경계가 없어서 기저를 삼각함수로 적을 수 있고, 미분이 계수의 곱셈이 됩니다. 평균이 $0$이라는 조건은 전체가 한꺼번에 흘러가는 운동을 뺀 것입니다. 이 조건이 없으면 상수 벡터장에서 $\mathsf{D}u = 0$이 되어 $\lVert \mathsf{D}u \rVert$가 노름이 되지 않습니다.

(D)에서 $H$의 원소는 경계에서 $0$이라고 말할 수 없습니다. $\mathbf{L}^2$의 극한을 잡는 동안 벽을 따라 미끄러지는 성분은 살아남고, 벽을 뚫고 나가는 성분만 사라집니다. 이 말의 정확한 뜻은 경계가 매끄러울 때 따로 증명해야 합니다.

## 증명

:::idea
(1)과 (2)는 이미 있는 콤팩트 포함과 고유계의 정리를 닫힌 부분공간에 쓰는 것이다. (3)과 (5)는 매끄러운 벡터장에서 부분적분하고 극한을 잡는다. (4)는 벡터값 삼각함수를 $k$와 나란한 것과 수직인 것으로 나누면 발산이 나란한 쪽만 본다는 데서 나온다.
:::

:::hint
$\cos\langle k, x \rangle\,b$의 발산을 계산해 보세요. 언제 $0$이 됩니까? 나란한 방향의 것은 어떤 함수의 기울기입니까?
:::

:::hint
(5)에서는 $\int\partial_j\varphi_i\,\partial_i\varphi_j$를 부분적분해 미분의 짝을 바꾸어 보세요.
:::

:::proof
(D)에서 $\varphi, \psi$가 매끄럽고 하나가 $C_c^\infty(\Omega)$의 원소이면 $\int_\Omega\varphi\,\partial_j\psi = -\int_\Omega\psi\,\partial_j\varphi$이다. (P)에서 $\varphi, \psi$가 주기 다항식이면 곱 $\varphi\psi$는 주기가 $2\pi$이고 $x_j$에 대한 적분에서 양 끝의 값이 같으므로 같은 식이 성립한다. 이것을 부분적분이라 부른다. 극한을 잡으면 (P)에서 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$와 주기 다항식 $P$에 대하여
$$
\langle \mathsf{D}_jq, J_QP \rangle = -\langle q, J_Q\partial_jP \rangle \qquad (*)
$$
이다.

**1의 증명.** $H$는 가분인 힐베르트 공간 $\mathbf{L}^2(\Omega)^n$의 닫힌 부분공간이다. $\mathbf{H}^1(\Omega)$의 노름은 $\mathbf{L}^2(\Omega)$의 노름 이상이므로 $V \subseteq H$이고, $V$는 $\mathcal{V}$가 주는 원소를 모두 포함하므로 $H$에서 조밀하다. $V$는 가분인 힐베르트 공간 $\mathbf{H}^1(\Omega)^n$의 닫힌 부분공간이다. (D)에서는 $V \subseteq \mathbf{H}^1_0(\Omega)^n$이므로 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해, (P)에서는 $V$의 원소의 성분의 평균이 $0$이므로(평균은 $\mathbf{L}^2$에서 연속이다) [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]의 (3)의 (ii)에 의해 $V$의 모든 $u$에서
$$
\lVert \mathsf{D}u \rVert^2 \le \sum_{i=1}^{n}\lVert u_i \rVert_{\mathbf{H}^1}^2 \le C\lVert \mathsf{D}u \rVert^2
$$
인 실수 $C$가 있다. 그러므로 $\langle \mathsf{D}u, \mathsf{D}v \rangle$는 $V$의 내적이고 같은 수렴을 정하며, $V$는 이 내적으로도 가분인 힐베르트 공간이다.

(D)에서는 [[rellich-theorem|렐리히 정리]]의 (1), (P)에서는 그 (2)의 (i)에 의해 성분마다의 포함사상이 콤팩트 작용소이다. 성분이 유한 개이므로 콤팩트 작용소의 (3)과 (4)에 의해 $V \to H$도 콤팩트 작용소이다.

무한차원이라는 것은 (P)에서는 (4)의 (i)의 벡터장이 서로 직교하고 무한히 많다는 것에서 나온다. (D)에서는 $\Omega$에 포함되는 서로소인 열린 공을 아무 개수나 잡을 수 있고, 공마다 그 안의 콤팩트 집합 밖에서 $0$인 [[smooth-bump-functions|범프 함수]] $\psi \ne 0$을 잡아 $\varphi = (\partial_2\psi, -\partial_1\psi)$($n = 3$이면 셋째 성분을 $0$으로 둔다)라 하면 $\varphi \in \mathcal{V}(\Omega)$이다. $\partial_2\psi = 0$이면 $\psi$는 둘째 좌표축과 나란한 직선마다 상수이고 멀리서 $0$이므로 $\psi = 0$이 되어 모순이다. 그러므로 $\varphi \ne 0$이고, 서로소인 공에서 얻은 $\varphi$들은 일차독립이다.

**2의 증명.** $a(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle$, $\iota$를 포함사상 $V \to H$로 두고 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]을 쓴다. 그 항목의 (1)에 의해 고유계 $(\lambda_k)$, $(e_k)$가 있고 $\lambda_k$는 양수이며 무한히 커진다. (2)에 의해 $(\lambda_k)$는 고유계를 잡는 방법에 따르지 않는다. $V$가 $H$에서 조밀하므로 (3)에 의해 $\{e_k\}$는 $H$의 정규직교 기저이다. (i)은 그 항목의 (4)의 (ii)와 (3)이고, (ii)는 (5)의 (i)이다. (iii)의 앞부분은 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (3)과 힐베르트 공간의 정규직교 기저의 (1)에서, 뒷부분은
$$
\begin{aligned}
\lVert \mathsf{D}P_Kv \rVert^2 &= \sum_{k=1}^{K}\lambda_kc_k(v)^2, \\
\lVert \mathsf{D}(v - P_Kv) \rVert^2 &= \sum_{k=K+1}^{\infty}\lambda_kc_k(v)^2
\end{aligned}
$$
에서 나온다.

**3의 증명.** $\operatorname{div} : \mathbf{H}^1(\Omega)^n \to \mathbf{L}^2(\Omega)$는 연속이고, $\varphi \in \mathcal{V}$이면 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)에 의해 $\operatorname{div} J_\Omega\varphi = J_\Omega\operatorname{div}\varphi = 0$이다. 따라서 $V$에서 $\operatorname{div} u = 0$이다. (D)에서 $q \in \mathbf{H}^1(\Omega)$이고 $\varphi \in \mathcal{V}(\Omega)$이면 약한 도함수의 정의에 의해
$$
\begin{aligned}
\langle J_\Omega\varphi, \mathsf{D}q \rangle &= \sum_{i=1}^{n}\langle J_\Omega\varphi_i, \mathsf{D}_iq \rangle \\
&= -\langle J_\Omega\operatorname{div}\varphi, q \rangle = 0
\end{aligned}
$$
이고, (P)에서는 $(*)$로 같은 계산을 한다. 왼쪽은 $J_\Omega\varphi$에 대하여 $\mathbf{L}^2(\Omega)^n$에서 연속이므로 $H$의 모든 원소에서 $0$이다.

**4의 증명.** *스칼라의 기저.* 성분이 정수인 $m \ne 0$에 대하여 $m_j \ne 0$인 $j$를 잡고 $x_j$에 대해 먼저 적분하면 $\int_Q\cos\langle m, x \rangle\,dx = \int_Q\sin\langle m, x \rangle\,dx = 0$이다. $k, l \in \Lambda^+$이면 $k + l$의 $0$이 아닌 첫 성분도 양수이므로 $k + l \ne 0$이다. 곱을 합으로 바꾸는 공식에서
$$
\begin{gathered}
J_Q(2\pi)^{-n/2}, \quad J_Q\gamma\cos\langle k, x \rangle, \\
J_Q\gamma\sin\langle k, x \rangle \quad (k \in \Lambda^+)
\end{gathered}
$$
는 $\mathbf{L}^2(Q)$의 정규직교 집합이다. 여러 변수의 삼각다항식에 의한 고른 근사의 (2)에 의해 모든 주기 다항식은 이 함수들의 일차결합이다($k$와 $-k$의 코사인은 같고 사인은 부호만 다르다). $u \in \mathbf{L}^2(Q)$와 $\varepsilon > 0$에 대하여 $\lVert u - J_Q\varphi \rVert < \varepsilon$인 $\varphi \in C_c(Q)$를 잡고([[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)) $0$으로 늘인다. $c = (\pi, \dots, \pi)$라 하면 $h(x) = \varphi(x + c)$는 그 항목의 (3)의 가정을 $L = \pi$로 만족하므로, $|x_i| \le \pi$인 모든 $x$에서 $|h(x) - P(x)| < \varepsilon$인 주기 다항식 $P$가 있다. $\cos\langle k, x - c \rangle = \pm\cos\langle k, x \rangle$이고 사인도 같으므로 $P(x - c)$도 주기 다항식이고, $Q$에서 $\varphi$와의 차가 $\varepsilon$보다 작다. 따라서 위의 집합은 $\mathbf{L}^2(Q)$의 정규직교 기저이다.

*벡터장의 기저.* $e_i^0$을 $\mathbb{R}^n$의 표준기저라 하자. $k \in \Lambda^+$마다 $k/|k|, a_{k,1}, \dots, a_{k,n-1}$은 $\mathbb{R}^n$의 정규직교 기저이므로([[gram-schmidt-process|그람–슈미트 과정]]의 (2)와 (5)), 벡터장
$$
\begin{gathered}
(2\pi)^{-n/2}e_i^0, \\
\gamma\cos\langle k, x \rangle\,b, \quad \gamma\sin\langle k, x \rangle\,b \\
\bigl(b \in \{k/|k|, a_{k,1}, \dots, a_{k,n-1}\}\bigr)
\end{gathered}
$$
가 주는 원소 전체 $E$는 $\mathbf{L}^2(Q)^n$의 정규직교 기저이고, 성분이 주기 다항식인 벡터장은 이들의 유한 일차결합이다.

(i) 평균이 $0$인 그런 벡터장을 $\varphi = \sum_k(\cos\langle k, x \rangle\,b_k + \sin\langle k, x \rangle\,b_k')$로 쓰면
$$
\begin{aligned}
\operatorname{div}\varphi = \sum_k\bigl(&-\langle k, b_k \rangle\sin\langle k, x \rangle \\
&+ \langle k, b_k' \rangle\cos\langle k, x \rangle\bigr)
\end{aligned}
$$
이므로, $\operatorname{div}\varphi = 0$인 것은 정확히 모든 $k$에서 $\langle k, b_k \rangle = \langle k, b_k' \rangle = 0$일 때이다. 따라서 $\mathcal{V}_{\mathrm{per}}$는 (i)의 벡터장의 유한 일차결합 전체이고, (i)의 원소의 집합 $E_0$은 $H_{\mathrm{per}}$의 정규직교 기저이다. $e, e' \in E_0$이 $k, k'$에서 온 것이라 하자. $\partial_j$는 코사인을 $-k_j$배의 사인으로, 사인을 $k_j$배의 코사인으로 바꾸므로 $\langle \mathsf{D}e, \mathsf{D}e' \rangle$는 $e = e'$이면 $|k|^2$이고 $e \ne e'$이면 $0$이다. 그러므로 $\langle \mathsf{D}v, \mathsf{D}e \rangle = |k|^2\langle v, e \rangle$가 $v \in \mathcal{V}_{\mathrm{per}}$에서, 따라서 모든 $v \in V_{\mathrm{per}}$에서 성립한다. $|k| \le r$인 $k$는 유한 개이므로 $E_0$을 $|k|$가 작은 것부터 늘어놓을 수 있고, 이것은 고유계이다. 가장 작은 $|k|$는 $1$이다.

(ii) $H_{\mathrm{per}}$의 원소가 두 조건을 만족한다는 것은 평균의 연속성과 (3)이다. 거꾸로 $u$가 두 조건을 만족하면 $u$는 상수 벡터장의 원소와 직교하고,
$$
\begin{aligned}
\operatorname{grad}\sin\langle k, x \rangle &= \cos\langle k, x \rangle\,k, \\
\operatorname{grad}\cos\langle k, x \rangle &= -\sin\langle k, x \rangle\,k
\end{aligned}
$$
이므로 $b = k/|k|$인 $E$의 원소와도 직교한다. $E$는 정규직교 기저이므로 $u$는 $E_0$의 생성의 폐포 $H_{\mathrm{per}}$에 든다.

(iii) $V_{\mathrm{per}}$의 원소가 조건을 만족한다는 것은 정의와 (3)에서 나온다. 거꾸로 $u$가 조건을 만족한다고 하자. $(*)$에 의해 모든 주기 다항식 $P$에서 $\langle u, J_Q\operatorname{grad} P \rangle = -\langle \operatorname{div} u, J_QP \rangle = 0$이고, 극한을 잡으면 모든 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$에서 $\langle u, \mathsf{D}q \rangle = 0$이다. (ii)에 의해 $u \in H_{\mathrm{per}}$이다. $k$에서 온 $e \in E_0$에 대하여 $(*)$를 한 번 더 쓰면 $\langle \mathsf{D}u, \mathsf{D}e \rangle = |k|^2\langle u, e \rangle$이다. $|k|^{-1}\mathsf{D}e$들은 앞의 계산에 의해 $\mathbf{L}^2(Q)^{n \times n}$의 정규직교 집합이므로, 정규직교 집합과 순서 없는 합의 (3)의 베셀 부등식에서
$$
\sum_{e \in E_0}|k|^2\langle u, e \rangle^2 \le \lVert \mathsf{D}u \rVert^2 < \infty
$$
이다. (2)의 (i)에 의해 $u \in V_{\mathrm{per}}$이다.

(iv) $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$이면 계수의 세 등식은 $(*)$에 $P = 1$, $\gamma\cos\langle k, x \rangle$, $\gamma\sin\langle k, x \rangle$를 넣은 것이다. 위의 스칼라의 기저에서 힐베르트 공간의 정규직교 기저의 (1)의 (e)를 쓰면 $\lVert \mathsf{D}_jq \rVert^2 = \sum_kk_j^2(\alpha_k(q)^2 + \beta_k(q)^2)$이고, $j$에 대하여 더하면 합의 식을 얻는다. 거꾸로 합이 유한하다고 하자. $q$의 전개에서 $|k| \le N$인 항까지 더한 $J_QP_N$은 $\mathbf{L}^2(Q)$에서 $q$로 수렴하고, $M < N$이면 $\lVert \mathsf{D}J_Q(P_N - P_M) \rVert^2$은 $M < |k| \le N$인 항의 합이므로 $(J_QP_N)$은 $\mathbf{H}^1(Q)$의 코시 수열이다. 그 극한은 $\mathbf{L}^2(Q)$에서의 극한 $q$와 같으므로 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$이다.

**5의 증명.** $\varphi$가 (D)에서는 $C_c^\infty(\Omega)^n$의 원소, (P)에서는 성분이 주기 다항식인 벡터장이라 하자. 부분적분을 두 번 하면
$$
\int_\Omega\partial_j\varphi_i\,\partial_i\varphi_j = \int_\Omega\partial_i\varphi_i\,\partial_j\varphi_j
$$
이므로, 모든 $i$, $j$에 대하여 더하면 $\sum_{i,j}\int_\Omega\partial_j\varphi_i\,\partial_i\varphi_j = \int_\Omega(\operatorname{div}\varphi)^2$이다. 한편
$$
\begin{aligned}
&\sum_{i < j}(\partial_i\varphi_j - \partial_j\varphi_i)^2 \\
&\ = \sum_{i,j}(\partial_j\varphi_i)^2 - \sum_{i,j}\partial_j\varphi_i\,\partial_i\varphi_j
\end{aligned}
$$
이다. 적분하면 $J_\Omega\varphi$에서 (5)의 등식을 얻는다. 양변은 $\mathbf{H}^1(\Omega)^n$에서 연속이므로 폐포에서도 성립한다. $u \in V$이면 (3)에 의해 $\operatorname{div} u = 0$이다.

**6의 증명.** (D)에서 $J_\Omega\psi \in \mathbf{H}^1(\Omega)$이므로 (3)에 의해 $J_\Omega\operatorname{grad}\psi$는 $H$와 직교한다. (P)에서 $\psi \in C_c^\infty(Q)$라 하자. $\varphi \in \mathcal{V}_{\mathrm{per}}$이면 부분적분에서 $\int_Q\langle \varphi, \operatorname{grad}\psi \rangle = -\int_Q\psi\operatorname{div}\varphi = 0$이고, 극한을 잡으면 된다. $\operatorname{grad}\psi = 0$이면 $\psi$는 좌표축과 나란한 직선마다 상수이고 경계 가까이에서 $0$이므로 $\psi = 0$이다. 그러므로 $\operatorname{grad}\psi \ne 0$이고 $J_\Omega\operatorname{grad}\psi \ne 0$이다. $H$와 직교하는 $0$이 아닌 원소가 있으므로 $H$는 전체가 아니다.
:::

## 예시와 반례

:::example[주기 상자의 가장 느린 흐름]
$n = 2$인 (P)에서 $|k| = 1$인 $k \in \Lambda^+$는 $(1, 0)$과 $(0, 1)$입니다. 각각에 수직인 단위벡터로 $(0, 1)$과 $(1, 0)$을 잡으면 고윳값 $1$의 고유벡터는
$$
\begin{gathered}
(0, \cos x_1), \quad (0, \sin x_1), \\
(\cos x_2, 0), \quad (\sin x_2, 0)
\end{gathered}
$$
의 상수배 넷입니다. 저마다 한 방향으로만 미끄러지는 층의 흐름입니다. 다음 고윳값은 $2$이고 $k = (1, 1)$과 $(1, -1)$에서 나옵니다. $k = (1, 1)$의 $\cos(x_1 + x_2)\,(1, -1)$과 $k = (1, -1)$의 $\cos(x_1 - x_2)\,(1, 1)$을 더하면
$$
\begin{aligned}
&(2\cos x_1\cos x_2, \\
&\ 2\sin x_1\sin x_2)
\end{aligned}
$$
입니다. 격자 모양으로 늘어선 소용돌이이고, 점성만 있으면 이 모양을 지키며 줄어듭니다.
:::

:::example[(5)의 등식을 눈으로 보기]
$n = 2$인 (P)에서 $u$가 $(\sin x_2, 0)$이 주는 원소이면 $\lVert \mathsf{D}u \rVert^2 = \int_Q(\cos x_2)^2 = 2\pi^2$입니다. 발산은 $0$이고 $\mathsf{D}_1u_2 - \mathsf{D}_2u_1$은 $-\cos x_2$가 주는 원소이므로 오른쪽도 $2\pi^2$입니다. 반대로 $(\sin x_1, 0)$에서는 소용돌이가 $0$이고 발산 $\cos x_1$이 같은 값을 냅니다. 이 벡터장은 $V_{\mathrm{per}}$에 들지 않습니다.
:::

:::counterexample[발산이 0 이어도 H 에 들지 않을 수 있다]
$\Omega = (0, 1)^2$이고 $u$가 상수 벡터장 $(1, 0)$이 주는 원소라 합니다. 발산은 $0$입니다. 그러나 $q$를 $x_1$이 주는 원소로 잡으면 $\langle u, \mathsf{D}q \rangle = 1$이므로 (3)에 의해 $u \notin H(\Omega)$입니다. 이 흐름은 왼쪽 벽으로 들어와 오른쪽 벽으로 나갑니다. $H(\Omega)$는 벽을 지나는 흐름을 허락하지 않습니다.
:::

:::counterexample[한 차원에는 이런 흐름이 없다]
$n = 1$이고 $\Omega$가 유계 열린구간일 때 같은 식으로 $\mathcal{V}(\Omega)$를 정하면, $\varphi' = 0$이고 콤팩트 집합 밖에서 $0$인 함수는 $0$뿐이므로 $\mathcal{V}(\Omega) = \{0\}$입니다. 발산이 없는 흐름이 비켜 갈 다른 방향이 없기 때문입니다.
:::

## 확인 질문

:::check[(P)에서 평균이 0 이라는 조건을 빼면 (1)의 어디가 깨지는가?]
상수 벡터장이 들어오고 거기서 $\lVert \mathsf{D}u \rVert = 0$입니다. 그러면 $\langle \mathsf{D}u, \mathsf{D}v \rangle$가 내적이 아니게 됩니다. (D)에서는 $0$이 아닌 상수 벡터장이 $\mathbf{H}^1_0(\Omega)^n$에 들지 않으므로 이런 조건이 필요 없습니다.
:::

:::check[h ∈ H 가 V 에 들지 않으면 Σλ_kc_k(h)² 은 무엇인가?]
(2)의 (i)에 의해 $\infty$입니다. 처음 $K$개의 합 $\lVert \mathsf{D}P_Kh \rVert^2$은 늘 유한하지만 $K$와 함께 끝없이 커집니다. 에너지 $\sum c_k(h)^2 = \lVert h \rVert^2$은 그래도 유한합니다.
:::

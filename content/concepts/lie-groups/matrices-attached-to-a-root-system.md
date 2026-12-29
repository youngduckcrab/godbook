---
title: 근계에서 만든 행렬
title_en: Matrices Attached to a Root System
aliases: [근계가 정하는 선형사상, 카르탕 행렬의 관계식을 만족하는 행렬, Lusztig–Geck matrices, canonical model of the adjoint representation]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20"]
level: undergrad
summary: 기약 근계의 단순근과 근으로 번호를 매긴 기저 위에, 근열의 길이만으로 성분이 정해지는 선형사상을 단순근마다 세 개씩 만든다. 이 사상들의 괄호는 반단순 리 대수의 단순근 벡터 생성원과 같은 관계식을 만족한다.
requires: [root-system, two-roots-in-a-root-system, irreducible-root-system, cartan-matrix-of-a-root-system, matrices-and-linear-maps-over-a-field, lie-algebra, complex-field, vector-space-over-a-field, base-of-a-root-system, classification-of-connected-dynkin-diagrams, exceptional-root-systems]
proof: full
sources:
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "Section 2, Remark 2.1, Definition 2.3, Lemma 2.5, Lemma 2.6, p.2–4, Section 3, p.4, Remark 3.1, Remark 3.2, Lemma 3.3, Lemma 3.4, p.5, Lemma 3.5, p.6"
    checked: original
    note: "사상의 정의와 네 관계식, 그것을 근열의 두 보조정리로 바꾸는 짜임이 출처와 같다. 출처의 m⁻_i(α) 와 m⁺_i(α) 는 이 항목의 q_i(α) + 1 과 p_i(α) + 1 이고, 출처의 카르탕 행렬 성분 a_ij = (α_j, α_i^∨) 는 이 항목의 c_ij 와 같다. 책에 따라 전치를 쓰므로 견줄 때 첨자를 확인해야 한다. 둘째 보조정리의 증명은 정리해서 바꾸었다. 출처는 네 수 가운데 어느 것이 2 인지에 따라 세 경우로 나누고, 이 항목은 네 내적의 부호에서 (α, α_i) 가 0 인 경우와 (α, α_j) 가 0 인 경우를 바로 끝낸다. 남은 경우의 모순을 출처는 근의 길이가 두 가지 이하라는 것에서 얻고, 이 항목은 n(α_i, α) 가 정수가 아니게 된다는 것에서 얻는다. 또 출처는 계수가 2 인 세 형 A₂, B₂, G₂ 에 가정을 만족하는 근이 없다는 것을 먼저 확인하고, 이 항목은 G₂ 형만 따로 확인한다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 3, 3.3 A glimpse of Kac–Moody theory, Definition 3.3.11, p.143–144, Lemma 3.3.12, p.144–145; Chapter 2, 2.7 Lusztig’s canonical basis, Remark 2.7.4, p.101–102"
    checked: original
    note: "같은 사상을 정의하고 (3)의 관계식을 보인다. Lemma 3.3.12 의 증명은 이 항목과 다르다. 고전형에서는 이미 있는 리 대수의 표준기저에 관한 딸림표현의 행렬이 이 사상이라는 것(Remark 2.7.4)을 쓰고, 다섯 예외형에서는 컴퓨터로 확인한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, $n(v, \alpha)$는 [[root-system|근계]], 근열은 [[two-roots-in-a-root-system|근계의 두 근]], 기약은 [[irreducible-root-system|기약 근계와 가장 높은 근]], 번호 붙인 밑과 카르탕 행렬은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 것이다. $L(V, V)$와 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $S, T \in L(V, V)$에 대하여 $[S, T] = S \circ T - T \circ S$는 [[lie-algebra|리 대수]]의 (2)의 리 괄호이다. 정수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

$\Phi$가 기약 근계이고 $\alpha_1, \dots, \alpha_\ell$이 $\Phi$의 번호 붙인 밑이며 $c_{ij} = n(\alpha_j, \alpha_i)$가 그 카르탕 행렬의 성분이라 하자. $V$를 기저가
$$
u_1, \dots, u_\ell, \quad v_\alpha\ (\alpha \in \Phi)
$$
인 $\mathbb{C}$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. $\dim_{\mathbb{C}} V = \ell + |\Phi|$이다.

$1 \le i \le \ell$이고 $\alpha \in \Phi$, $\alpha \ne \alpha_i$, $\alpha \ne -\alpha_i$일 때, $\alpha + k\alpha_i \in \Phi$인 가장 큰 정수 $k$를 $p_i(\alpha)$, $\alpha - k\alpha_i \in \Phi$인 가장 큰 정수 $k$를 $q_i(\alpha)$로 쓴다. 곧 $\alpha$를 지나는 $\alpha_i$-근열은 $\alpha - q_i(\alpha)\alpha_i, \dots, \alpha + p_i(\alpha)\alpha_i$이다. $\alpha + \alpha_i \in \Phi$이거나 $\alpha - \alpha_i \in \Phi$이면 $\alpha \ne \alpha_i$, $\alpha \ne -\alpha_i$이므로 이 두 수가 정해진다.

**사상의 정의.** $V$ 위의 선형사상 $e_i, f_i, h_i$($1 \le i \le \ell$)를 기저에서 다음과 같이 정한다. $1 \le j \le \ell$이고 $\alpha \in \Phi$이다.
$$
\begin{aligned}
&e_iu_j = |c_{ji}|\,v_{\alpha_i}, \\
&\alpha + \alpha_i \in \Phi\text{이면 } \\
&\quad e_iv_\alpha = (q_i(\alpha) + 1)v_{\alpha + \alpha_i}, \\
&e_iv_{-\alpha_i} = u_i, \\
&\text{그 밖의 } \alpha\text{에서 } e_iv_\alpha = 0_V
\end{aligned}
$$
$$
\begin{aligned}
&f_iu_j = |c_{ji}|\,v_{-\alpha_i}, \\
&\alpha - \alpha_i \in \Phi\text{이면 } \\
&\quad f_iv_\alpha = (p_i(\alpha) + 1)v_{\alpha - \alpha_i}, \\
&f_iv_{\alpha_i} = u_i, \\
&\text{그 밖의 } \alpha\text{에서 } f_iv_\alpha = 0_V
\end{aligned}
$$
$$
\begin{aligned}
&h_iu_j = 0_V, \\
&h_iv_\alpha = n(\alpha, \alpha_i)v_\alpha
\end{aligned}
$$

다음이 성립한다. $i$, $j$는 $1$부터 $\ell$까지의 정수이다.

1. (뒤집기) $\omega u_j = u_j$, $\omega v_\alpha = v_{-\alpha}$로 정한 선형사상 $\omega : V \to V$는 $\omega \circ \omega = i_V$이고
   $$
   \begin{gathered}
   \omega \circ e_i = f_i \circ \omega, \\
   \omega \circ f_i = e_i \circ \omega, \\
   \omega \circ h_i = -h_i \circ \omega
   \end{gathered}
   $$
   를 만족한다.
2. (근열의 두 보조정리) $i \ne j$이고 $\alpha \in \Phi$이며 $\alpha + \alpha_i - \alpha_j \in \Phi$라 하자.
   - (i) $\alpha + \alpha_i \in \Phi$이고 $\alpha \ne \alpha_j$이면 $\alpha - \alpha_j \in \Phi$이다. $\alpha - \alpha_j \in \Phi$이고 $\alpha \ne -\alpha_i$이면 $\alpha + \alpha_i \in \Phi$이다.
   - (ii) $\alpha + \alpha_i \in \Phi$이고 $\alpha - \alpha_j \in \Phi$이면
     $$
     \begin{aligned}
     &(p_j(\alpha) + 1) \\
     &\quad \cdot (q_i(\alpha - \alpha_j) + 1) \\
     &= (q_i(\alpha) + 1) \\
     &\quad \cdot (p_j(\alpha + \alpha_i) + 1)
     \end{aligned}
     $$
     이다.
3. (관계식)
   $$
   \begin{aligned}
   &[h_i, h_j] = o, \\
   &[h_i, e_j] = c_{ij}e_j, \\
   &[h_i, f_j] = -c_{ij}f_j, \\
   &[e_i, f_i] = h_i, \\
   &[e_i, f_j] = o \quad (i \ne j)
   \end{aligned}
   $$
   이다.
:::

:::english
Root systems and $n(v, \alpha)$, root strings, irreducibility, numbered bases and Cartan matrices are as defined for root systems. $L(V, V)$ and the zero map $o$ are as for linear maps over a field, and $[S, T] = S \circ T - T \circ S$ is the Lie bracket of $S, T \in L(V, V)$. Integers standing for complex numbers are read by the usual convention.

Let $\Phi$ be an irreducible root system, $\alpha_1, \dots, \alpha_\ell$ a numbered base of $\Phi$, and $c_{ij} = n(\alpha_j, \alpha_i)$ the entries of its Cartan matrix. Let $V$ be the vector space over $\mathbb{C}$ with basis $u_1, \dots, u_\ell$, $v_\alpha$ ($\alpha \in \Phi$). Then $\dim_{\mathbb{C}} V = \ell + |\Phi|$.

For $1 \le i \le \ell$ and $\alpha \in \Phi$ with $\alpha \ne \alpha_i$, $\alpha \ne -\alpha_i$, write $p_i(\alpha)$ for the largest integer $k$ with $\alpha + k\alpha_i \in \Phi$ and $q_i(\alpha)$ for the largest integer $k$ with $\alpha - k\alpha_i \in \Phi$. That is, the $\alpha_i$-string through $\alpha$ is $\alpha - q_i(\alpha)\alpha_i, \dots, \alpha + p_i(\alpha)\alpha_i$. If $\alpha + \alpha_i \in \Phi$ or $\alpha - \alpha_i \in \Phi$, then $\alpha \ne \alpha_i$ and $\alpha \ne -\alpha_i$, so these two numbers are defined.

**Definition of the maps.** Linear maps $e_i, f_i, h_i$ ($1 \le i \le \ell$) on $V$ are defined on the basis as follows, for $1 \le j \le \ell$ and $\alpha \in \Phi$. $e_iu_j = |c_{ji}|\,v_{\alpha_i}$; $e_iv_\alpha$ is $(q_i(\alpha) + 1)v_{\alpha + \alpha_i}$ if $\alpha + \alpha_i \in \Phi$, is $u_i$ if $\alpha = -\alpha_i$, and is $0_V$ otherwise. $f_iu_j = |c_{ji}|\,v_{-\alpha_i}$; $f_iv_\alpha$ is $(p_i(\alpha) + 1)v_{\alpha - \alpha_i}$ if $\alpha - \alpha_i \in \Phi$, is $u_i$ if $\alpha = \alpha_i$, and is $0_V$ otherwise. $h_iu_j = 0_V$ and $h_iv_\alpha = n(\alpha, \alpha_i)v_\alpha$.

The following hold, where $i$ and $j$ are integers from $1$ to $\ell$.

1. (Flip) The linear map $\omega : V \to V$ given by $\omega u_j = u_j$, $\omega v_\alpha = v_{-\alpha}$ satisfies $\omega \circ \omega = i_V$, $\omega \circ e_i = f_i \circ \omega$, $\omega \circ f_i = e_i \circ \omega$ and $\omega \circ h_i = -h_i \circ \omega$.
2. (Two lemmas on root strings) Let $i \ne j$, $\alpha \in \Phi$ and $\alpha + \alpha_i - \alpha_j \in \Phi$.
   - (i) If $\alpha + \alpha_i \in \Phi$ and $\alpha \ne \alpha_j$, then $\alpha - \alpha_j \in \Phi$. If $\alpha - \alpha_j \in \Phi$ and $\alpha \ne -\alpha_i$, then $\alpha + \alpha_i \in \Phi$.
   - (ii) If $\alpha + \alpha_i \in \Phi$ and $\alpha - \alpha_j \in \Phi$, then $(p_j(\alpha) + 1)(q_i(\alpha - \alpha_j) + 1) = (q_i(\alpha) + 1)(p_j(\alpha + \alpha_i) + 1)$.
3. (Relations) $[h_i, h_j] = o$, $[h_i, e_j] = c_{ij}e_j$, $[h_i, f_j] = -c_{ij}f_j$, $[e_i, f_i] = h_i$, and $[e_i, f_j] = o$ for $i \ne j$.
:::

## 직관

근계에서 출발해 리 대수를 만들고 싶습니다. 리 대수가 이미 있다면 그것은 딸림 표현으로 자기 자신에 작용합니다. 근 벡터는 근의 자리를 옮기고, $\mathfrak{t}$의 원소는 자리마다 수를 곱합니다. 그러니 거꾸로, 근마다 자리를 하나씩 놓고 $\mathfrak{t}$ 몫의 자리를 $\ell$개 더 놓은 다음, 그 위에서 근 벡터처럼 움직이는 사상을 직접 적어 보자는 생각이 듭니다.

자리를 옮기는 방법은 분명합니다. $e_i$는 $\alpha$의 자리를 $\alpha + \alpha_i$의 자리로 옮기면 됩니다. 어려운 것은 앞에 붙일 수입니다. 근마다 근 벡터를 어떻게 고르는지에 따라 부호가 달라지고, 부호를 맞추는 일이 까다롭습니다. 여기서 쓰는 방법은 부호를 아예 없앱니다. 붙이는 수는 근열에서 $\alpha$가 몇째 자리에 있는지를 센 $q_i(\alpha) + 1$과 $p_i(\alpha) + 1$이고, 모두 자연수입니다.

이렇게 정한 수가 맞는지는 관계식으로 확인합니다. $[e_i, f_i] = h_i$는 근열 하나 안의 일이라 $\mathfrak{sl}_2$의 표현과 같은 계산입니다. 고비는 $i \ne j$일 때 $e_i$와 $f_j$가 교환한다는 것입니다. $\alpha$에서 $\alpha + \alpha_i - \alpha_j$로 가는 두 길이 있고, 두 길에서 곱한 수가 같아야 합니다. (2)가 바로 그것입니다. 리 대수는 나오지 않고 근계의 사실만으로 증명합니다.

## 증명

:::idea
$[e_i, f_i] = h_i$는 근열 하나에서 계산하면 $(p + 1)q - (q + 1)p = q - p$가 된다. $i \ne j$일 때 $[e_i, f_j] = o$는 (2)로 바뀐다. $\mathrm{G}_2$형에서는 (2)의 (ii)의 가정을 만족하는 근이 없고, 다른 형에서는 근열의 항이 세 개 이하라 네 인수가 $1$이나 $2$이며, 내적이 $0$인지만 보면 된다.
:::

:::hint
(2)의 (i)에서 $\langle \alpha, \alpha_j \rangle > 0$이면 바로 끝난다. 아니면 $\beta = \alpha + \alpha_i - \alpha_j$와 $\alpha$의 차 $\alpha_i - \alpha_j$가 근이 아니라는 것에서 $n(\alpha_i, \alpha) \le -2$를 얻는다.
:::

:::hint
(2)의 (ii)에서 $a = n(\alpha, \alpha_i)$, $b = n(\alpha, \alpha_j)$로 두면 $a \le 0$, $b \ge 0$, $a \le c_{ij}$, $b \ge -c_{ji}$이다. $a = 0$이면 $c_{ij} = 0$이다.
:::

:::proof
"두 근의 (n)"은 [[two-roots-in-a-root-system|근계의 두 근]], "카르탕의 (n)"은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]], "밑의 (n)"은 [[base-of-a-root-system|근계의 밑]], "분류의 (n)"은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 (n)이다. 근의 $2$배와 $0$은 근이 아니다. $i \ne j$이면 $\alpha_i - \alpha_j$는 근이 아니고(밑의 (4)의 (iii)) $0$도 아니다. $\alpha \ne \alpha_i$, $\alpha \ne -\alpha_i$이면 두 근의 (4)의 (i)에 의해
$$
q_i(\alpha) - p_i(\alpha) = n(\alpha, \alpha_i) \qquad (\text{가})
$$
이다. 또 $\alpha + \alpha_i \in \Phi$이면 근열을 한 칸 옮겨 세어
$$
\begin{aligned}
q_i(\alpha + \alpha_i) &= q_i(\alpha) + 1, \\
p_i(\alpha + \alpha_i) &= p_i(\alpha) - 1
\end{aligned} \qquad (\text{나})
$$
이다. $\Phi = -\Phi$이므로 $p_i(-\alpha) = q_i(\alpha)$이다.

**1의 증명.** $\omega \circ \omega = i_V$는 정의에서 바로 나온다. $\omega e_iu_j = |c_{ji}|v_{-\alpha_i} = f_i\omega u_j$이고, $\omega e_iv_{-\alpha_i} = u_i = f_iv_{\alpha_i}$이다. $\alpha + \alpha_i \in \Phi$이면
$$
\begin{aligned}
\omega e_iv_\alpha &= (q_i(\alpha) + 1)v_{-\alpha - \alpha_i} \\
&= (p_i(-\alpha) + 1)v_{-\alpha - \alpha_i} \\
&= f_iv_{-\alpha}
\end{aligned}
$$
이다. 그 밖의 $\alpha$에서는 $\omega e_iv_\alpha$와 $f_iv_{-\alpha}$가 모두 $0_V$이다. 따라서 $\omega \circ e_i = f_i \circ \omega$이고, 양쪽에서 $\omega$를 합성하면 $e_i \circ \omega = \omega \circ f_i$이다. $n(-\alpha, \alpha_i) = -n(\alpha, \alpha_i)$이므로 $\omega \circ h_i = -h_i \circ \omega$이다.

**2의 (i)의 증명.** *첫째 문장.* $\langle \alpha, \alpha_j \rangle > 0$이면 $\alpha \ne -\alpha_j$이고 가정에 의해 $\alpha \ne \alpha_j$이므로, 두 근의 (3)에 의해 $\alpha - \alpha_j \in \Phi$이다. $\langle \alpha, \alpha_j \rangle \le 0$이라 하고 $\beta = \alpha + \alpha_i - \alpha_j \in \Phi$라 하자. $\beta - \alpha = \alpha_i - \alpha_j$는 근도 $0$도 아니므로 두 근의 (3)에 의해 $\langle \beta, \alpha \rangle \le 0$이다($\langle \beta, \alpha \rangle > 0$이면 $\beta \ne -\alpha$이다). 따라서
$$
\begin{aligned}
0 &\ge n(\beta, \alpha) \\
&= 2 + n(\alpha_i, \alpha) - n(\alpha_j, \alpha) \\
&\ge 2 + n(\alpha_i, \alpha)
\end{aligned}
$$
이고 $n(\alpha_i, \alpha) \le -2$이다. $\alpha + \alpha_i \in \Phi$이므로 $\alpha \ne \alpha_i$, $\alpha \ne -\alpha_i$이고, 두 근의 (1)에 의해 $n(\alpha, \alpha_i)$는 음의 정수이며 $n(\alpha, \alpha_i)\,n(\alpha_i, \alpha) \le 3$이므로 $n(\alpha, \alpha_i) = -1$이다. 그러면
$$
n(\beta, \alpha_i) = -1 + 2 - c_{ij} \ge 1
$$
이므로 $\langle \beta, \alpha_i \rangle > 0$이다. $\alpha \ne \alpha_j$이므로 $\beta \ne \alpha_i$이고, 내적이 양수이므로 $\beta \ne -\alpha_i$이다. 두 근의 (3)에 의해 $\beta - \alpha_i = \alpha - \alpha_j \in \Phi$이다.

*둘째 문장.* $\alpha^- = -\alpha$로 두면 $\alpha^- + \alpha_j - \alpha_i = -(\alpha + \alpha_i - \alpha_j) \in \Phi$, $\alpha^- + \alpha_j = -(\alpha - \alpha_j) \in \Phi$이고 $\alpha^- \ne \alpha_i$이다. $i$와 $j$의 역할을 바꾸어 첫째 문장을 쓰면 $\alpha^- - \alpha_i \in \Phi$, 곧 $\alpha + \alpha_i \in \Phi$이다.

**2의 (ii)의 증명.** $\alpha$, $\alpha + \alpha_i$, $\alpha - \alpha_j$, $\alpha + \alpha_i - \alpha_j$가 모두 근이라 하자.

*$\mathrm{G}_2$형에는 이런 $\alpha$가 없다.* $\Phi$가 $\mathrm{G}_2$형이라 하자. $-\alpha$는 $i$와 $j$를 바꾼 조건을 만족하므로 $i$의 단순근이 긴 근이라고 해도 된다. 긴 단순근을 $\gamma$, 짧은 단순근을 $\delta$라 하면 양근은
$$
\begin{gathered}
\gamma, \quad \delta, \quad \gamma + \delta, \quad \gamma + 2\delta, \\
\gamma + 3\delta, \quad 2\gamma + 3\delta
\end{gathered}
$$
이다. 이것은 [[exceptional-root-systems|예외형 근계와 분류의 완성]]의 (5)의 번호 붙인 밑을 차례로 $\gamma$, $\delta$로 두고 $12$개의 근을 적은 것이다. $\beta$와 $\beta + \gamma$가 모두 근인 근 $\beta$는
$$
\begin{gathered}
\delta, \quad \gamma + 3\delta, \\
-\gamma - \delta, \quad -2\gamma - 3\delta
\end{gathered}
$$
네 개뿐이다. $\alpha$와 $\alpha - \delta$가 모두 이 가운데 있어야 하는데, 네 근 가운데 차가 $\delta$인 둘은 없다.

*나머지 형.* $\Phi$가 $\mathrm{G}_2$형이 아니라 하자. 분류의 (3)의 (iii)에 의해 $\beta \ne \gamma$, $\beta \ne -\gamma$인 모든 $\beta, \gamma \in \Phi$에서
$$
n(\beta, \gamma)\,n(\gamma, \beta) \le 2 \qquad (\text{다})
$$
이고, 두 근의 (1)에 의해 $|n(\beta, \gamma)| \le 2$이다. $\alpha_i$-근열의 첫 항 $\beta$에서는 (가)에 의해 근열의 항의 개수가 $1 - n(\beta, \alpha_i)$이므로, 모든 근열의 항은 세 개 이하이다.

$\beta$와 $\beta + \alpha_i$가 근이면 $p_i(\beta) \ge 1$이고 $p_i(\beta) + q_i(\beta) \le 2$이므로, $(p_i(\beta), q_i(\beta))$는 $(1, 0)$, $(1, 1)$, $(2, 0)$ 가운데 하나이다. (가)에 의해 $n(\beta, \alpha_i)$는 차례로 $-1$, $0$, $-2$이다. 따라서
$$
\begin{aligned}
&n(\beta, \alpha_i) \le 0, \\
&n(\beta, \alpha_i) = 0\text{이면} \\
&\quad q_i(\beta) + 1 = 2, \\
&n(\beta, \alpha_i) < 0\text{이면} \\
&\quad q_i(\beta) + 1 = 1
\end{aligned} \qquad (\text{라})
$$
이다. $-\beta$에 이것을 쓰면, $\beta$와 $\beta - \alpha_j$가 근일 때
$$
\begin{aligned}
&n(\beta, \alpha_j) \ge 0, \\
&n(\beta, \alpha_j) = 0\text{이면} \\
&\quad p_j(\beta) + 1 = 2, \\
&n(\beta, \alpha_j) > 0\text{이면} \\
&\quad p_j(\beta) + 1 = 1
\end{aligned} \qquad (\text{마})
$$
이다. 이제
$$
\begin{gathered}
a = n(\alpha, \alpha_i), \quad b = n(\alpha, \alpha_j), \\
c = c_{ij} = n(\alpha_j, \alpha_i), \\
d = c_{ji} = n(\alpha_i, \alpha_j)
\end{gathered}
$$
라 하자. $c, d \le 0$이고, $c = 0$인 것은 정확히 $d = 0$일 때이다(카르탕의 (1)). (라)를 $\beta = \alpha$와 $\beta = \alpha - \alpha_j$에, (마)를 $\beta = \alpha$와 $\beta = \alpha + \alpha_i$에 쓰면
$$
\begin{gathered}
a \le 0, \quad a - c \le 0, \\
b \ge 0, \quad b + d \ge 0
\end{gathered}
$$
이고, 증명할 식의 네 인수 $p_j(\alpha) + 1$, $q_i(\alpha - \alpha_j) + 1$, $q_i(\alpha) + 1$, $p_j(\alpha + \alpha_i) + 1$은 차례로 $b = 0$, $a = c$, $a = 0$, $b = -d$일 때 $2$이고 아니면 $1$이다.

- $a = 0$이면 $c \ge 0$이므로 $c = 0$이고 $d = 0$이다. $a = c$이므로 왼쪽은 $2(p_j(\alpha) + 1)$이다. $b = -d$인 것은 $b = 0$과 같은 조건이므로 오른쪽도 $2(p_j(\alpha) + 1)$이다.
- $b = 0$이면 $d \ge 0$이므로 $d = 0$이고 $c = 0$이다. $b = -d$이므로 오른쪽은 $2(q_i(\alpha) + 1)$이고, $a = c$인 것은 $a = 0$과 같은 조건이므로 왼쪽도 $2(q_i(\alpha) + 1)$이다.
- $a < 0$이고 $b > 0$이면 $a = c$와 $b = -d$가 함께 성립하거나 함께 성립하지 않는다는 것을 보이면 된다.

마지막 경우에 $a = c$이고 $b \ne -d$라 하자. $c = a < 0$이므로 $d \le -1$이고, $b + d \ge 0$, $b \ne -d$이므로 $b > -d \ge 1$이다. $b \le 2$이므로 $b = 2$, $d = -1$이다. $\alpha - \alpha_j \in \Phi$이므로 $\alpha \ne \alpha_j$, $\alpha \ne -\alpha_j$이고, (다)에 의해 $n(\alpha_j, \alpha) = 1$이다. $\lVert \beta \rVert^2 = \langle \beta, \beta \rangle$로 쓰면 $n(\alpha, \alpha_j)\lVert \alpha_j \rVert^2 = n(\alpha_j, \alpha)\lVert \alpha \rVert^2$이므로 $\lVert \alpha \rVert^2 = 2\lVert \alpha_j \rVert^2$이다. 같은 식을 $\alpha_i$, $\alpha_j$에 쓰면 $\lVert \alpha_j \rVert^2 = |c|\,\lVert \alpha_i \rVert^2$이다. 따라서
$$
\lVert \alpha \rVert^2 = 2|c|\,\lVert \alpha_i \rVert^2
$$
이다. $n(\alpha, \alpha_i)\lVert \alpha_i \rVert^2 = n(\alpha_i, \alpha)\lVert \alpha \rVert^2$이고 $n(\alpha, \alpha_i) = a = c$이므로 $c = 2|c|\,n(\alpha_i, \alpha)$이고, $n(\alpha_i, \alpha) = -\frac{1}{2}$이다. 이것은 정수가 아니므로 모순이다.

$b = -d$이고 $a \ne c$라 하자. $-\alpha$와, $i$와 $j$를 바꾼 것에서 위의 네 수는 차례로 $-b$, $-a$, $d$, $c$이다. $-b = d$이고 $-a \ne -c$이므로 방금 다룬 경우이고, 모순이다.

**3의 증명.** *$[h_i, h_j] = o$.* $h_i$와 $h_j$는 모두 기저의 각 벡터를 스칼라배로 보내므로 교환한다.

*$[h_i, e_j] = c_{ij}e_j$.* $c_{ij} = n(\alpha_j, \alpha_i)$이다. $h_ie_ju_k - e_jh_iu_k = |c_{kj}|\,n(\alpha_j, \alpha_i)v_{\alpha_j} = c_{ij}e_ju_k$이다. $\alpha + \alpha_j \in \Phi$이면 $h_ie_jv_\alpha - e_jh_iv_\alpha$는 $e_jv_\alpha$의 $n(\alpha + \alpha_j, \alpha_i) - n(\alpha, \alpha_i) = c_{ij}$배이다. $\alpha = -\alpha_j$이면 $h_iu_j - n(-\alpha_j, \alpha_i)u_j = c_{ij}u_j = c_{ij}e_jv_\alpha$이다. 그 밖의 $\alpha$에서는 두 쪽이 모두 $0_V$이다. 이 식의 앞뒤에 $\omega$를 합성하면 (1)에 의해 $[-h_i, f_j] = c_{ij}f_j$이고, 이것이 셋째 식이다.

*$[e_i, f_i] = h_i$.* $e_if_iu_k = |c_{ki}|u_i = f_ie_iu_k$이므로 $u_k$에서는 두 쪽이 $0_V$이다. $v_{\alpha_i}$에서는 $e_iv_{\alpha_i} = 0_V$이고
$$
\begin{aligned}
e_if_iv_{\alpha_i} &= e_iu_i = |c_{ii}|v_{\alpha_i} \\
&= 2v_{\alpha_i} = h_iv_{\alpha_i}
\end{aligned}
$$
이다. $v_{-\alpha_i}$에서는 $f_iv_{-\alpha_i} = 0_V$이고 $-f_ie_iv_{-\alpha_i} = -f_iu_i = -2v_{-\alpha_i} = h_iv_{-\alpha_i}$이다. $\alpha \ne \alpha_i$, $\alpha \ne -\alpha_i$라 하고 $p = p_i(\alpha)$, $q = q_i(\alpha)$로 쓰자. $q \ge 1$이면 (나)에 의해 $q_i(\alpha - \alpha_i) = q - 1$이므로 $e_if_iv_\alpha = (p + 1)q\,v_\alpha$이고, $q = 0$이면 $f_iv_\alpha = 0_V$이므로 같은 식이 성립한다. 마찬가지로 $f_ie_iv_\alpha = (q + 1)p\,v_\alpha$이다. 따라서
$$
\begin{aligned}
[e_i, f_i]v_\alpha &= \bigl((p + 1)q - (q + 1)p\bigr)v_\alpha \\
&= (q - p)v_\alpha
\end{aligned}
$$
이고, (가)에 의해 이것은 $h_iv_\alpha$이다.

*$i \ne j$일 때 $[e_i, f_j] = o$.* 기저의 벡터를 하나씩 본다.

- $u_k$: $f_ju_k$는 $v_{-\alpha_j}$의 배수이다. $-\alpha_j + \alpha_i$는 근이 아니고 $-\alpha_j \ne -\alpha_i$이므로 $e_iv_{-\alpha_j} = 0_V$이다. 마찬가지로 $f_jv_{\alpha_i} = 0_V$이므로 $f_je_iu_k = 0_V$이다.
- $v_{\alpha_i}$와 $v_{-\alpha_j}$: $e_iv_{\alpha_i} = 0_V$이고 $f_jv_{\alpha_i} = 0_V$이다. $e_iv_{-\alpha_j} = 0_V$이고 $f_jv_{-\alpha_j} = 0_V$이다.
- $v_{\alpha_j}$: $e_if_jv_{\alpha_j} = e_iu_j = |c_{ji}|v_{\alpha_i}$이다. $\alpha_i - \alpha_j \notin \Phi$이므로 $q_i(\alpha_j) = q_j(\alpha_i) = 0$이고, (가)에 의해 $p_j(\alpha_i) = -n(\alpha_i, \alpha_j) = |c_{ji}|$이다. $\alpha_i + \alpha_j \in \Phi$이면 (나)에 의해
  $$
  \begin{aligned}
  f_je_iv_{\alpha_j} &= f_jv_{\alpha_i + \alpha_j} \\
  &= (p_j(\alpha_i + \alpha_j) + 1)v_{\alpha_i} \\
  &= p_j(\alpha_i)v_{\alpha_i} = |c_{ji}|v_{\alpha_i}
  \end{aligned}
  $$
  이다. $\alpha_i + \alpha_j \notin \Phi$이면 $e_iv_{\alpha_j} = 0_V$이고 $|c_{ji}| = p_j(\alpha_i) = 0$이다.
- $v_{-\alpha_i}$: (1)에 의해 $\omega \circ [e_i, f_j] = [f_i, e_j] \circ \omega = -[e_j, f_i] \circ \omega$이다. 방금 본 것에서 $i$와 $j$를 바꾸면 $[e_j, f_i]v_{\alpha_i} = 0_V$이므로 $[e_i, f_j]v_{-\alpha_i} = 0_V$이다.
- 나머지 $v_\alpha$: $\alpha$는 $\alpha_i$, $-\alpha_i$, $\alpha_j$, $-\alpha_j$가 아니다. $\alpha + \alpha_i - \alpha_j \ne 0$이므로 $\alpha - \alpha_j \ne -\alpha_i$이고 $\alpha + \alpha_i \ne \alpha_j$이다. 따라서 $e_if_jv_\alpha$와 $f_je_iv_\alpha$는 모두 $v_{\alpha + \alpha_i - \alpha_j}$의 배수이고, $\alpha + \alpha_i - \alpha_j \notin \Phi$이면 둘 다 $0_V$이다. $\alpha + \alpha_i - \alpha_j \in \Phi$라 하자. (2)의 (i)에 의해 $\alpha + \alpha_i$와 $\alpha - \alpha_j$는 둘 다 근이거나 둘 다 근이 아니다. 둘 다 근이 아니면 $e_iv_\alpha = f_jv_\alpha = 0_V$이다. 둘 다 근이면
  $$
  \begin{aligned}
  e_if_jv_\alpha &= (p_j(\alpha) + 1) \\
  &\quad \cdot (q_i(\alpha - \alpha_j) + 1) \\
  &\quad \cdot v_{\alpha + \alpha_i - \alpha_j}, \\
  f_je_iv_\alpha &= (q_i(\alpha) + 1) \\
  &\quad \cdot (p_j(\alpha + \alpha_i) + 1) \\
  &\quad \cdot v_{\alpha + \alpha_i - \alpha_j}
  \end{aligned}
  $$
  이고, (2)의 (ii)에 의해 둘은 같다.
:::

## 예시와 반례

:::example[$\mathrm{A}_1$형]
$\Phi = \{\alpha_1, -\alpha_1\}$이고 $c_{11} = 2$입니다. $V$의 기저를 $v_{\alpha_1}, u_1, v_{-\alpha_1}$의 순서로 놓으면
$$
\begin{aligned}
e_1 &= \begin{pmatrix} 0 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}, \\
f_1 &= \begin{pmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 2 & 0 \end{pmatrix}, \\
h_1 &= \operatorname{diag}(2, 0, -2)
\end{aligned}
$$
입니다. $\mathfrak{sl}_2(\mathbb{C})$의 $3$차원 기약 표현과 같은 모양입니다. $|c_{11}| = 2$가 빠지면 $[e_1, f_1] = h_1$이 맞지 않습니다.
:::

:::example[$\mathrm{B}_2$형에서 본 첨자]
$\alpha_1$이 긴 근, $\alpha_2$가 짧은 근이고 $c_{12} = -1$, $c_{21} = -2$라 합시다. $[h_1, e_2]$와 $[h_2, e_1]$을 $u_1$에서 확인해 봅시다. $e_2u_1 = |c_{12}|v_{\alpha_2} = v_{\alpha_2}$이고 $h_1v_{\alpha_2} = n(\alpha_2, \alpha_1)v_{\alpha_2} = -v_{\alpha_2}$이므로 $[h_1, e_2]u_1 = -e_2u_1$입니다. $e_1u_1 = 2v_{\alpha_1}$이고 $h_2v_{\alpha_1} = n(\alpha_1, \alpha_2)v_{\alpha_1} = -2v_{\alpha_1}$이므로 $[h_2, e_1]u_1 = -2e_1u_1$입니다. $c_{12} = -1$, $c_{21} = -2$와 맞습니다.

$\alpha_1$을 지나는 $\alpha_2$-근열은 $\alpha_1, \alpha_1 + \alpha_2, \alpha_1 + 2\alpha_2$입니다. $e_2$를 거듭 쓰면 $e_2v_{\alpha_1} = v_{\alpha_1 + \alpha_2}$, $e_2v_{\alpha_1 + \alpha_2} = 2v_{\alpha_1 + 2\alpha_2}$로 앞에 붙는 수가 하나씩 커집니다.
:::

:::example[$\mathrm{A}_3$형에서 두 길이 만나는 자리]
$\mathrm{A}_3$형의 양근은 $\alpha_1$, $\alpha_2$, $\alpha_3$, $\alpha_1 + \alpha_2$, $\alpha_2 + \alpha_3$, $\alpha_1 + \alpha_2 + \alpha_3$입니다. $\alpha = \alpha_2 + \alpha_3$이고 $i = 1$, $j = 3$이면 $\alpha + \alpha_1 = \alpha_1 + \alpha_2 + \alpha_3$, $\alpha - \alpha_3 = \alpha_2$, $\alpha + \alpha_1 - \alpha_3 = \alpha_1 + \alpha_2$가 모두 근입니다. 근열의 항이 두 개뿐이므로 (2)의 (ii)의 네 인수는 모두 $1$이고, 두 길은 모두 $v_\alpha$를 $v_{\alpha_1 + \alpha_2}$로 보냅니다.
:::

:::counterexample[(2)의 (i)에서 $\alpha \ne \alpha_j$를 빼면 거짓이다]
$\mathrm{A}_2$형에서 $\alpha = \alpha_2$, $i = 1$, $j = 2$라 합시다. $\alpha + \alpha_1 - \alpha_2 = \alpha_1$과 $\alpha + \alpha_1$은 근이지만 $\alpha - \alpha_2 = 0$은 근이 아닙니다. 이 자리에서는 $f_2v_{\alpha_2}$가 근의 자리 대신 $u_2$로 가고, $e_1u_2 = |c_{21}|v_{\alpha_1}$이 모자란 몫을 채웁니다.
:::

:::counterexample[붙이는 수를 모두 $1$로 하면 관계식이 깨진다]
$\mathrm{B}_2$형에서 $e_2$와 $f_2$가 근의 자리를 옮길 때 붙이는 수를 모두 $1$로 바꾸었다고 합시다. $\alpha_1$은 $\alpha_2$-근열의 첫 항이므로 $e_2f_2v_{\alpha_1} = 0_V$이고 $f_2e_2v_{\alpha_1} = v_{\alpha_1}$이어서 $[e_2, f_2]v_{\alpha_1} = -v_{\alpha_1}$입니다. 그런데 $h_2v_{\alpha_1} = -2v_{\alpha_1}$입니다.
:::

## 확인 질문

:::check[$\alpha + \alpha_i \in \Phi$이면 $e_iv_\alpha$가 $0_V$이 아닌 까닭은 무엇인가?]
앞에 붙는 수가 $q_i(\alpha) + 1$이고 $q_i(\alpha) \ge 0$이므로 $1$ 이상입니다. $f_i$ 쪽의 $p_i(\alpha) + 1$도 같습니다. 근의 자리를 옮길 수 있으면 반드시 $0$이 아닌 배수로 옮깁니다.
:::

:::check[$i \ne j$이고 $c_{ij} = 0$이면 $e_iu_j$는 무엇인가?]
$e_iu_j = |c_{ji}|v_{\alpha_i}$이고, $c_{ij} = 0$이면 $c_{ji} = 0$이므로 $0_V$입니다. $u_j$에서 $e_i$로 나갈 수 있는 것은 딘킨 도형에서 $i$와 $j$가 이어져 있거나 $i = j$일 때입니다.
:::

---
title: 단위 원판의 쌍정칙 자기동형
title_en: Automorphisms of the Unit Disk
aliases: [원판의 자기동형, 원판의 자기동형군, automorphisms of the disc, disk automorphism, Blaschke factor]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위 원판의 쌍정칙 자기동형은 원판의 한 점을 중심으로 보내는 일차 분수함수에 절댓값이 1 인 수를 곱한 것뿐이다. 그 점과 수는 하나로 정해지고, 원판의 어느 점도 다른 어느 점으로 옮길 수 있다. 한 점이 중심으로 가고 그 점의 미분계수가 양수인 자기동형은 하나뿐이다."
requires: [biholomorphic-function, schwarz-lemma, moebius-transformation, extended-complex-plane, complex-derivative, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, nth-roots-of-complex-numbers]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.5.2 소절 Automorphisms of the disc, Proposition 3.5.2, Exercise 3.5.4, Proposition 3.5.3 과 각주 (p.88), 증명 (p.89), Exercise 3.5.6 (p.89); 5.2절, Exercise 5.2.3 (p.125); 6.3.1 소절, Exercise 6.3.4 (p.159)"
    checked: original
    note: "φ_a 의 식과 기호는 출처의 것이고, (1)의 값과 미분계수는 Proposition 3.5.2 의 (i), (iii)이다. 단위원이 단위원으로 간다는 (2)의 끝 문장은 같은 명제의 (ii)이다. 출처는 책에 따라 부호를 바꾼 (a − z)/(1 − āz) 를 쓴다고 각주에 적는다. 모든 자기동형이 이 꼴이라는 Proposition 3.5.3 의 증명에서 출처는 가장자리로 갈 때 절댓값이 1 로 간다는 것과 최대 절댓값 원리를 쓰고, 이 항목은 함수와 그 역함수에 슈바르츠 보조정리를 한 번씩 쓴다. Exercise 3.5.6 은 두 점을 맞바꾸는 자기동형이 하나 있음을 보이게 하는 문제로, (4)와 가까운 물음이다. Exercise 6.3.4 는 단일연결 영역에서 아무 점을 아무 점으로 옮기는 자기동형이 있음을 보이게 하고, 원판의 경우가 (4)이다. Exercise 5.2.3 은 원판에서 0 과 1/2 을 뺀 집합의 자기동형을 정하게 하는데, 항등함수가 아닌 것이 예시 '$a = 1/2$일 때의 값'의 φ_{1/2} 의 부호를 바꾼 함수이다."
  - ref: isabelle-hol-complex-analysis
    loc: "Riemann_Mapping.thy:13–93, 94–112"
    checked: original
    note: "출처의 Moebius_function 은 exp(it)(z − w)/(1 − w̄z) 이다. 절댓값이 1 보다 작다는 증명(:31–52)에 나오는 등식이 이 항목의 (2)이다."
  - ref: beck-first-course-complex-analysis
    loc: "연습문제 source/exercises-chap3.ptx:85–116, :318–325"
    checked: original
    note: "|a| < 1 일 때 (z − a)/(1 − āz) 가 뫼비우스 변환이고, 역함수가 a 를 −a 로 바꾼 것이며, 단위 원판을 자신으로 보내는 전단사임을 보이게 하는 세 물음이다. :318–325 는 단위원을 자신으로 보내면서 0 을 1/2 로 보내는 뫼비우스 변환을 찾게 하고, 확인 질문 '$f \\in \\operatorname{Bih}(\\mathbb{D})$이고 $f(0) = 1/2$이면 $|f'(0)|$은 얼마입니까?'의 가정에 맞는 함수가 그 답이 된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단위 원판 $\mathbb{D}$, 쌍정칙 자기동형과 그 전체의 군 $\operatorname{Bih}(\mathbb{D})$는 [[biholomorphic-function|쌍정칙 함수]]의 것이다. 미분계수는 [[complex-derivative|복소 미분]], 행렬 $N \in GL_2(\mathbb{C})$와 그것이 정하는 뫼비우스 변환은 [[moebius-transformation|뫼비우스 변환]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]]의 것이다.

$a \in \mathbb{D}$라 하자. $|z| \le 1$이면 $|\overline{a}z| \le |a| < 1$이므로 $1 - \overline{a}z \ne 0$이다. $z \in \mathbb{D}$에서의 값이
$$
\varphi_a(z) = \frac{z - a}{1 - \overline{a}z}
$$
인 함수를 $\varphi_a$로 쓴다. $\varphi_0$은 항등함수이다.

다음이 성립한다. 아래에서 $a$, $b$, $p$는 $\mathbb{D}$의 점이다.

1. ($\varphi_a$의 성질) $\varphi_a$는 $\mathbb{D}$의 쌍정칙 자기동형이고 $\varphi_a^{-1} = \varphi_{-a}$이다. $\varphi_a(a) = 0$, $\varphi_a(0) = -a$이고, $\mathbb{D}$의 모든 $z$에서
   $$
   \varphi_a'(z) = \frac{1 - |a|^2}{(1 - \overline{a}z)^2}
   $$
   이다. 특히 $\varphi_a'(0) = 1 - |a|^2$이고 $\varphi_a'(a) = \dfrac{1}{1 - |a|^2}$이다. 또 $|\lambda| = 1$인 복소수 $\lambda$와 $\mathbb{D}$의 모든 $z$에서 $\varphi_{\lambda a}(\lambda z) = \lambda\varphi_a(z)$이다. 특히 $\varphi_{-a}(-z) = -\varphi_a(z)$이다.
2. (절댓값) 모든 복소수 $c$, $z$에서
   $$
   \begin{aligned}
   &|1 - \overline{c}z|^2 - |z - c|^2 \\
   &\quad = (1 - |c|^2)(1 - |z|^2)
   \end{aligned}
   $$
   이다. 따라서 $\mathbb{D}$의 모든 $z$에서
   $$
   \begin{aligned}
   &1 - |\varphi_a(z)|^2 \\
   &\quad = \frac{(1 - |a|^2)(1 - |z|^2)}{|1 - \overline{a}z|^2}
   \end{aligned}
   $$
   이고, $|z| = 1$이면 $|z - a| = |1 - \overline{a}z|$이다.
3. (모든 자기동형) $f \in \operatorname{Bih}(\mathbb{D})$이면 $|\lambda| = 1$인 복소수 $\lambda$와 $a \in \mathbb{D}$가 있어 $f = \lambda\varphi_a$이다. 이런 $(\lambda, a)$는 하나뿐이고 $a = f^{-1}(0)$이다. 거꾸로 이런 꼴의 함수는 모두 $\operatorname{Bih}(\mathbb{D})$의 원소이다. 특히 $f(0) = 0$인 $f \in \operatorname{Bih}(\mathbb{D})$는 $|\lambda| = 1$인 $\lambda$를 곱하는 함수이다.
4. (점을 옮기기) $\varphi_{-b} \circ \varphi_a$는 $a$를 $b$로 보내는 $\mathbb{D}$의 쌍정칙 자기동형이다.
5. (하나로 정하기) $f \in \operatorname{Bih}(\mathbb{D})$이고 $f(p) = 0$이며 $f'(p)$가 양의 실수이면 $f = \varphi_p$이다.
6. (행렬로 쓰기) $|\alpha|^2 - |\beta|^2 = 1$인 복소수 $\alpha$, $\beta$에 대하여
   $$
   N = \begin{pmatrix} \alpha & \beta \\ \overline{\beta} & \overline{\alpha} \end{pmatrix}
   $$
   으로 두면 $N$이 정하는 뫼비우스 변환은 $z \in \mathbb{D}$에서의 값이 $(\alpha z + \beta)/(\overline{\beta}z + \overline{\alpha})$인 $\operatorname{Bih}(\mathbb{D})$의 원소를 준다. $\operatorname{Bih}(\mathbb{D})$의 모든 원소는 이렇게 나타나고, 두 행렬이 같은 원소를 주는 것은 정확히 하나가 다른 하나와 같거나 그 $-1$배일 때이다. 이런 두 행렬의 곱도 이런 꼴이며, 곱은 합성을 준다.
:::

:::english
The unit disk $\mathbb{D}$, its biholomorphic automorphisms and the group $\operatorname{Bih}(\mathbb{D})$ of them, derivatives, matrices $N \in GL_2(\mathbb{C})$ and the Möbius transformations they determine, complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers, the conjugate and the modulus are those of their entries.

Let $a \in \mathbb{D}$. If $|z| \le 1$, then $|\overline{a}z| \le |a| < 1$, so $1 - \overline{a}z \ne 0$. We write $\varphi_a$ for the function whose value at $z \in \mathbb{D}$ is
$$
\varphi_a(z) = \frac{z - a}{1 - \overline{a}z}.
$$
The function $\varphi_0$ is the identity.

The following hold. Below $a$, $b$, $p$ are points of $\mathbb{D}$.

1. (Properties of $\varphi_a$) $\varphi_a$ is a biholomorphic automorphism of $\mathbb{D}$ and $\varphi_a^{-1} = \varphi_{-a}$. We have $\varphi_a(a) = 0$, $\varphi_a(0) = -a$, and for all $z$ in $\mathbb{D}$
   $$
   \varphi_a'(z) = \frac{1 - |a|^2}{(1 - \overline{a}z)^2}.
   $$
   In particular $\varphi_a'(0) = 1 - |a|^2$ and $\varphi_a'(a) = \dfrac{1}{1 - |a|^2}$. Moreover $\varphi_{\lambda a}(\lambda z) = \lambda\varphi_a(z)$ for all complex numbers $\lambda$ with $|\lambda| = 1$ and all $z$ in $\mathbb{D}$. In particular $\varphi_{-a}(-z) = -\varphi_a(z)$.
2. (Modulus) For all complex numbers $c$, $z$
   $$
   \begin{aligned}
   &|1 - \overline{c}z|^2 - |z - c|^2 \\
   &\quad = (1 - |c|^2)(1 - |z|^2).
   \end{aligned}
   $$
   Hence for all $z$ in $\mathbb{D}$
   $$
   \begin{aligned}
   &1 - |\varphi_a(z)|^2 \\
   &\quad = \frac{(1 - |a|^2)(1 - |z|^2)}{|1 - \overline{a}z|^2},
   \end{aligned}
   $$
   and $|z - a| = |1 - \overline{a}z|$ if $|z| = 1$.
3. (All automorphisms) If $f \in \operatorname{Bih}(\mathbb{D})$, then there are a complex number $\lambda$ with $|\lambda| = 1$ and $a \in \mathbb{D}$ with $f = \lambda\varphi_a$. Such a pair $(\lambda, a)$ is unique and $a = f^{-1}(0)$. Conversely every function of this form belongs to $\operatorname{Bih}(\mathbb{D})$. In particular an $f \in \operatorname{Bih}(\mathbb{D})$ with $f(0) = 0$ is multiplication by some $\lambda$ with $|\lambda| = 1$.
4. (Moving points) $\varphi_{-b} \circ \varphi_a$ is a biholomorphic automorphism of $\mathbb{D}$ sending $a$ to $b$.
5. (Normalization) If $f \in \operatorname{Bih}(\mathbb{D})$, $f(p) = 0$ and $f'(p)$ is a positive real number, then $f = \varphi_p$.
6. (Matrices) For complex numbers $\alpha$, $\beta$ with $|\alpha|^2 - |\beta|^2 = 1$ put
   $$
   N = \begin{pmatrix} \alpha & \beta \\ \overline{\beta} & \overline{\alpha} \end{pmatrix}.
   $$
   The Möbius transformation determined by $N$ gives the element of $\operatorname{Bih}(\mathbb{D})$ whose value at $z \in \mathbb{D}$ is $(\alpha z + \beta)/(\overline{\beta}z + \overline{\alpha})$. Every element of $\operatorname{Bih}(\mathbb{D})$ arises in this way, and two such matrices give the same element exactly when one equals the other or $-1$ times the other. The product of two such matrices is again of this form, and products give compositions.
:::

## 직관

원판을 중심을 축으로 돌리는 것은 원판의 자기동형입니다. 그런데 중심을 다른 점으로 옮기는 자기동형도 있습니다. $\varphi_a$는 $a$를 중심으로 끌어오면서, 단위원 위의 점은 단위원 위에 둡니다. 분모 $1 - \overline{a}z$가 가장자리를 붙들어 주는 몫을 합니다. $|z| = 1$이면 분자와 분모의 절댓값이 같기 때문입니다.

더는 없다는 것이 (3)입니다. 자기동형 $f$가 $a$를 $0$으로 보낸다면, 먼저 $0$을 $a$로 보내고 $f$를 하면 $0$은 $0$으로 갑니다. 이 함수도 그 역함수도 슈바르츠 보조정리에 의해 중심에서 거리를 늘리지 못하므로, 둘 다 거리를 그대로 둡니다. 그러면 돌리는 함수뿐입니다.

그래서 자기동형 하나를 정하는 데 필요한 것은 중심으로 갈 점 하나와 돌리는 각 하나입니다. 리만 사상 정리에서 쌍정칙 함수를 하나로 못 박을 때 (5)의 조건을 붙이는 까닭이 이것입니다.

## 증명

:::idea
(2)의 등식은 양변을 펼치면 된다. 이 등식이 $\varphi_a$의 값이 $\mathbb{D}$에 든다는 것을 주고, $\varphi_{-a}$가 역함수라는 것은 직접 셈한다. (3)은 $f \circ \varphi_{-a}$와 그 역함수에 [[schwarz-lemma|슈바르츠 보조정리]]를 쓴다.
:::

:::hint
$g \in \operatorname{Bih}(\mathbb{D})$이고 $g(0) = 0$이면 $|g(z)| \le |z|$이고, $z = g^{-1}(g(z))$이므로 $|z| \le |g(z)|$이다.
:::

:::proof
**(2)** [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해 $|z - c|^2 = |z|^2 + |c|^2 - 2\operatorname{Re}(z\overline{c})$이고
$$
|1 - \overline{c}z|^2 = 1 + |c|^2|z|^2 - 2\operatorname{Re}(\overline{c}z)
$$
이다(실수부는 켤레를 취해도 같다). 빼면 $1 + |c|^2|z|^2 - |z|^2 - |c|^2 = (1 - |c|^2)(1 - |z|^2)$이다. $c = a$로 두고 $|1 - \overline{a}z|^2 > 0$으로 나누면 둘째 식이고, $|z| = 1$이면 오른쪽이 $0$이다.

**(1)** $z \in \mathbb{D}$이면 (2)에 의해 $1 - |\varphi_a(z)|^2 > 0$이므로 $\varphi_a(z) \in \mathbb{D}$이다. 행렬 $\begin{pmatrix} 1 & -a \\ -\overline{a} & 1 \end{pmatrix}$의 행렬식은 $1 - |a|^2 \ne 0$이므로, [[moebius-transformation|뫼비우스 변환]]의 (6)에 의해 $\varphi_a$는 정칙함수이고 도함수는 적힌 것과 같다. $z = 0$과 $z = a$를 넣으면 두 미분계수를 얻는다. $\varphi_a(a) = 0$과 $\varphi_a(0) = -a$는 식에서 바로 나온다. $w = \varphi_a(z)$이면
$$
\begin{aligned}
w + a &= \frac{(1 - |a|^2)z}{1 - \overline{a}z}, \\
1 + \overline{a}w &= \frac{1 - |a|^2}{1 - \overline{a}z}
\end{aligned}
$$
이므로 $\varphi_{-a}(w) = (w + a)/(1 + \overline{a}w) = z$이다. 곧 $\varphi_{-a} \circ \varphi_a$는 $\mathbb{D}$의 항등함수이다. $a$를 $-a$로 바꾸면 $\varphi_a \circ \varphi_{-a}$도 그렇다. 따라서 $\varphi_a : \mathbb{D} \to \mathbb{D}$는 전단사이고 역함수는 $\varphi_{-a}$이다. 끝으로 $|\lambda| = 1$이면 $\overline{\lambda a}\,\lambda z = |\lambda|^2\overline{a}z = \overline{a}z$이므로 $\varphi_{\lambda a}(\lambda z) = (\lambda z - \lambda a)/(1 - \overline{a}z) = \lambda\varphi_a(z)$이다.

**(3)** $|\lambda| = 1$이면 $\lambda$를 곱하는 함수는 $\mathbb{D}$의 쌍정칙 자기동형이고 역함수는 $\lambda^{-1}$을 곱하는 함수이다. 그러므로 $\lambda\varphi_a \in \operatorname{Bih}(\mathbb{D})$이다.

$f \in \operatorname{Bih}(\mathbb{D})$라 하고 $a = f^{-1}(0)$, $g = f \circ \varphi_{-a}$로 두자. 쌍정칙 함수의 (2)에 의해 $g \in \operatorname{Bih}(\mathbb{D})$이고, $g(0) = f(a) = 0$이며 $g^{-1}(0) = 0$이다. $g$와 $g^{-1}$에 슈바르츠 보조정리의 (1)을 쓰면 $\mathbb{D}$의 모든 $w$에서
$$
|w| = |g^{-1}(g(w))| \le |g(w)| \le |w|
$$
이다. 따라서 $|g(1/2)| = 1/2$이고, 슈바르츠 보조정리의 (2)에 의해 $|\lambda| = 1$인 $\lambda$가 있어 $g(w) = \lambda w$이다. $w = \varphi_a(z)$로 두면 $f(z) = \lambda\varphi_a(z)$이다.

$f = \lambda\varphi_a$이면 $f(a) = 0$이므로 $a = f^{-1}(0)$이고, (1)에 의해 $f'(a) = \lambda/(1 - |a|^2)$이므로 $\lambda = (1 - |a|^2)f'(a)$이다. 그러므로 $(\lambda, a)$는 하나로 정해진다. $f(0) = 0$이면 $a = 0$이고 $\varphi_0$은 항등함수이다.

**(4)** $\varphi_{-b}(\varphi_a(a)) = \varphi_{-b}(0) = b$이다.

**(5)** (3)에 의해 $f = \lambda\varphi_p$이고 $f'(p) = \lambda/(1 - |p|^2)$이다. 이것이 양의 실수이면 $\lambda$도 양의 실수이고, $|\lambda| = 1$이므로 $\lambda = 1$이다.

**(6)** $\det N = |\alpha|^2 - |\beta|^2 = 1$이므로 $N \in GL_2(\mathbb{C})$이다. $|\alpha|^2 = 1 + |\beta|^2$이므로 $\alpha \ne 0$이고 $|\beta| < |\alpha|$이다. $a = -\beta/\alpha$, $\lambda = \alpha/\overline{\alpha}$로 두면 $a \in \mathbb{D}$, $|\lambda| = 1$이고, $\mathbb{D}$의 모든 $z$에서
$$
\begin{aligned}
\alpha z + \beta &= \alpha(z - a), \\
\overline{\beta}z + \overline{\alpha} &= \overline{\alpha}(1 - \overline{a}z)
\end{aligned}
$$
이다. 둘째 값은 $0$이 아니므로 뫼비우스 변환의 (1)의 (i)에 의해 $N$이 정하는 변환은 $z$를 $\lambda\varphi_a(z)$로 보낸다.

거꾸로 $|\lambda| = 1$, $a \in \mathbb{D}$라 하자. [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)에 의해 $\alpha^2 = \lambda/(1 - |a|^2)$인 $\alpha$가 있다. $\beta = -\alpha a$로 두면 $|\alpha|^2 = 1/(1 - |a|^2)$이므로 $|\alpha|^2 - |\beta|^2 = |\alpha|^2(1 - |a|^2) = 1$이고, $\alpha/\overline{\alpha} = \alpha^2/|\alpha|^2 = \lambda$이다. 그러므로 $\lambda\varphi_a$는 이 $\alpha$, $\beta$에서 나온다.

$(\alpha_1, \beta_1)$과 $(\alpha_2, \beta_2)$가 같은 $\lambda\varphi_a$를 준다고 하자. (3)에 의해 $j = 1$, $2$에서 $\beta_j = -\alpha_j a$이고 $\alpha_j/\overline{\alpha_j} = \lambda$이다. $|\alpha_j|^2(1 - |a|^2) = 1$이므로 $\alpha_j^2 = \lambda|\alpha_j|^2 = \lambda/(1 - |a|^2)$이다. 따라서 $\alpha_2 = \pm\alpha_1$이고 $\beta_2$도 같은 부호로 $\pm\beta_1$이다. 거꾸로 $N$과 $-N$이 같은 변환을 준다는 것은 뫼비우스 변환의 (3)이다.

끝으로
$$
\begin{aligned}
&\begin{pmatrix} \alpha & \beta \\ \overline{\beta} & \overline{\alpha} \end{pmatrix}
\begin{pmatrix} \gamma & \delta \\ \overline{\delta} & \overline{\gamma} \end{pmatrix} \\
&\quad = \begin{pmatrix} \alpha\gamma + \beta\overline{\delta} & \alpha\delta + \beta\overline{\gamma} \\ \overline{\beta}\gamma + \overline{\alpha}\,\overline{\delta} & \overline{\beta}\delta + \overline{\alpha}\,\overline{\gamma} \end{pmatrix}
\end{aligned}
$$
이고, 아래 행의 두 성분은 위 행의 두 성분의 켤레를 자리를 바꾸어 놓은 것이다. 행렬식은 $1$이므로 곱도 같은 꼴이다. 곱이 합성을 준다는 것은 뫼비우스 변환의 (2)이다. 여기서 $\mathbb{D}$의 점 $z$를 [[extended-complex-plane|확장된 복소평면]]의 점 $\jmath(z)$로 본다.
:::

## 예시와 반례

:::example[$a = 1/2$일 때의 값]
$$
\varphi_{1/2}(z) = \frac{2z - 1}{2 - z}
$$
입니다. $\varphi_{1/2}(0) = -1/2$, $\varphi_{1/2}(1/2) = 0$, $\varphi_{1/2}(-1/2) = -4/5$입니다. 식은 $|z| = 1$인 점에서도 뜻이 있고, $z = i$에서의 값은 $(-4 + 3i)/5$입니다. 그 절댓값은 (2)가 말하는 대로 $1$입니다.
:::

:::example[$1/2$을 $1/3$로 보내기]
(4)에서 $a = 1/2$, $b = 1/3$으로 두면 $\varphi_{-1/3} \circ \varphi_{1/2}$입니다. 셈하면 이 함수는
$$
\varphi_{1/5}(z) = \frac{5z - 1}{5 - z}
$$
이고, $z = 1/2$에서 $(3/2)/(9/2) = 1/3$입니다. (3)을 보면 이것은 $1/2$을 $1/3$로 보내는 여러 자기동형 가운데 하나입니다. $|\lambda| = 1$인 $\lambda$마다 $\varphi_{1/2}$과 $\varphi_{-1/3}$ 사이에 $\lambda$를 곱하는 함수를 끼우면 $1/2$을 $1/3$로 보내는 자기동형이 하나씩 나오기 때문입니다.
:::

:::counterexample[합성의 순서]
$a = 1/2$, $b = i/2$이면 $0$에서
$$
\begin{aligned}
\varphi_b(\varphi_a(0)) &= -\frac{6 + 10i}{17}, \\
\varphi_a(\varphi_b(0)) &= -\frac{10 + 6i}{17}
\end{aligned}
$$
입니다. 두 값이 다르므로 군 $\operatorname{Bih}(\mathbb{D})$는 아벨군이 아닙니다. 두 값의 절댓값은 같습니다.
:::

:::counterexample[원판 밖의 $a$]
$|a| = 1$이면 $1 - \overline{a}z = \overline{a}(a - z)$이므로 $(z - a)/(1 - \overline{a}z)$는 $z \ne a$인 모든 점에서 값이 $-a$입니다. $a = 2$이면 식은 $(z - 2)/(1 - 2z)$이고 $\mathbb{D}$의 점 $1/2$에서 뜻이 없습니다. $\varphi_a$의 정의에서 $a \in \mathbb{D}$를 요구한 까닭입니다.
:::

:::counterexample[전사가 아닌 함수]
$f(z) = z/2$는 $\mathbb{D}$에서 $\mathbb{D}$로 가는 단사인 정칙함수이고 $f(0) = 0$, $f'(0) = 1/2$은 양의 실수입니다. 그러나 (5)와 달리 $\varphi_0$이 아닙니다. 상이 $\mathbb{D}$ 전체가 아니어서 $\operatorname{Bih}(\mathbb{D})$의 원소가 아닙니다.
:::

## 확인 질문

:::check[$a \ne 0$일 때 $\varphi_a$가 움직이지 않는 $\mathbb{D}$의 점이 있습니까?]
없습니다. $\varphi_a(z) = z$는 $z - a = z - \overline{a}z^2$, 곧 $z^2 = a/\overline{a}$입니다. 오른쪽의 절댓값이 $1$이므로 $|z| = 1$이고, 그런 $z$는 $\mathbb{D}$에 들지 않습니다.
:::

:::check[$f \in \operatorname{Bih}(\mathbb{D})$이고 $f(0) = 1/2$이면 $|f'(0)|$은 얼마입니까?]
$f = \lambda\varphi_a$로 쓰면 $f(0) = -\lambda a$이므로 $|a| = 1/2$입니다. $f'(0) = \lambda(1 - |a|^2)$이므로 $|f'(0)| = 3/4$입니다.
:::
